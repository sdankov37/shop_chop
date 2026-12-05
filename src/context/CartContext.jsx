import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { getProductById } from "../data/products.js";
import { useToast } from "./ToastContext.jsx";

export const FREE_DELIVERY_FROM = 5000; // бесплатная доставка от суммы
export const DELIVERY_PRICE = 300;
const PROMOS = { SHOP10: 10, CLUB20: 20 }; // промокод -> скидка в %

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const toast = useToast();
  const [items, setItems] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("cart")) ?? {};
    } catch {
      return {};
    }
  });
  const [promoCode, setPromoCode] = useState("");

  useEffect(() => {
    try {
      localStorage.setItem("cart", JSON.stringify(items));
    } catch {
      /* ignore */
    }
  }, [items]);

  const add = useCallback(
    (id) => {
      setItems((p) => ({ ...p, [id]: Math.min((p[id] ?? 0) + 1, 99) }));
      toast("Товар добавлен в корзину");
    },
    [toast],
  );

  const setQty = useCallback((id, qty) => {
    setItems((p) => {
      const next = { ...p };
      if (qty <= 0) delete next[id];
      else next[id] = Math.min(qty, 99);
      return next;
    });
  }, []);

  const clear = useCallback(() => {
    setItems({});
    setPromoCode("");
  }, []);

  const applyPromo = useCallback((code) => {
    const c = code.trim().toUpperCase();
    if (PROMOS[c]) {
      setPromoCode(c);
      return true;
    }
    return false;
  }, []);

  const totals = useMemo(() => {
    const lines = Object.entries(items)
      .map(([id, qty]) => ({ product: getProductById(id), qty }))
      .filter((l) => l.product);
    const count = lines.reduce((s, l) => s + l.qty, 0);
    const subtotal = lines.reduce((s, l) => s + l.product.price * l.qty, 0);
    const percent = PROMOS[promoCode] ?? 0;
    const discount = Math.round((subtotal * percent) / 100);
    const afterDiscount = subtotal - discount;
    const delivery =
      lines.length === 0 || afterDiscount >= FREE_DELIVERY_FROM
        ? 0
        : DELIVERY_PRICE;
    return {
      lines,
      count,
      subtotal,
      percent,
      discount,
      delivery,
      afterDiscount,
      promoCode,
      total: afterDiscount + delivery,
    };
  }, [items, promoCode]);

  return (
    <CartContext.Provider value={{ ...totals, add, setQty, clear, applyPromo }}>
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => useContext(CartContext);
