# Лабораторная работа №7 — Маршрутизация в React

Развитие проекта «Поиск фильмов» (React 19 + Vite + OMDb API) с использованием `react-router-dom`.

## Запуск

```bash
npm install
npm run dev     # http://localhost:5173
npm run lint
npm run build
```

Ключ OMDb API хранится в файле `.env` (образец — `.env.example`):

```
VITE_OMDB_API_KEY=ваш_ключ
```

## Маршруты

| Адрес            | Страница               | Что делает                                              |
| ---------------- | ---------------------- | ------------------------------------------------------- |
| `/`              | `HomePage.jsx`         | Автоматически загружает подборку (`?s=Marvel`)          |
| `/search`        | `SearchPage.jsx`       | Поиск; запрос и страница в адресе: `?q=Matrix&page=2`   |
| `/movie/:id`     | `MovieDetailsPage.jsx` | Подробности по `imdbID` (`?i=...&plot=full`)            |
| `*`              | `NotFoundPage.jsx`     | Страница 404                                            |

## Структура

```
laba-7/
├── public/no-poster.svg
└── src/
    ├── components/   Navbar.jsx, MovieCard.jsx
    ├── pages/        HomePage.jsx, SearchPage.jsx, MovieDetailsPage.jsx, NotFoundPage.jsx
    ├── api.js        запросы к OMDb (ключ из .env)
    ├── useDebounce.js
    ├── App.jsx       Navbar + Routes (страницы грузятся через React.lazy + Suspense)
    └── main.jsx      BrowserRouter
```

## Дополнительные задания

- `useSearchParams` — поисковый запрос синхронизирован с `?q=`
- Страница 404 — маршрут `path="*"`
- `React.lazy` + `Suspense` — страницы подгружаются динамически со спиннером
