# Digital House (ЛР №9, Unit + E2E)

Автоматизированное тестирование интернет-магазина Digital House. Вариант 3.

## Стек

- Next.js (Pages Router)
- Jest + React Testing Library
- Playwright

## Unit-тесты

1. `cartReducer` — добавление товара в корзину  
2. `QuantitySelector` — счётчик не уходит ниже 1 (+ увеличение)

```bash
npm test
```

## E2E

Сценарий «Добавление в корзину»: каталог → «В корзину» → `/cart` → товар в списке.  
API ЛР №8 мокается через `page.route()`.

```bash
npx playwright install
npm run test:e2e
```

UI-режим (удобно для скрина):

```bash
npm run test:e2e:ui
```

## Запуск приложения

```bash
npm install
npm run dev
```

http://localhost:3000/products
