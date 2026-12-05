# ShopChop (React + Vite)

## Запуск

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # сборка в dist/
npm run preview    # просмотр сборки
```

## Структура

- `src/data/products.js` — данные 15 товаров
- `src/pages/` — Home, Catalog, Product (один компонент на все товары), About, Contacts
- `src/components/` — Header, Footer, ProductCard, Modal, AppModals, OrderDialog, Faq, Layout
- `src/context/FavoritesContext.jsx` — избранное (сохраняется в localStorage)
- Маршруты: `/`, `/catalog`, `/product/:id`, `/about`, `/contacts`

## Публикация

`npm run build`, затем загрузите `dist/`. Для Netlify файл `public/_redirects`
уже добавлен. Для GitHub Pages замените `BrowserRouter` на `HashRouter` в `src/main.jsx`.
