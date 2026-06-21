# ShopEase E-commerce

A React e-commerce web application for browsing products, viewing details, and managing a shopping cart.

## Screenshots

### Product Listing

Browse products in a responsive grid with name, price, and thumbnail. Filter by category and sort options are applied via the API and persisted in the URL.

![Product listing page showing a grid of products with filters](docs/screenshots/product-listing.png)

### Add to Cart

View product details and add items to your cart. The footer updates with the cart item count and total value.

![Product detail page with Add to My Cart and updated cart footer](docs/screenshots/add-to-cart.png)

## Features

- **Product Listing** – Grid view with name, price, and thumbnail
- **Category Filters** – Multi-select category filtering via API (not local)
- **Sorting** – Sort by price or name, persisted in URL
- **Product Detail** – Dynamic route `/product/:id/details` using cached store data
- **Cart** – Add/remove items with MobX + Context API, persisted in localStorage
- **Footer** – Live cart item count and total value
- **Responsive** – Mobile-friendly inline styles
- **E2E Tests** – Playwright test suite

## Tech Stack

- Create React App (TypeScript)
- React Router v6
- MobX + React Context
- [got](https://github.com/sindresorhus/got) for API calls
- [Platzi Fake API](https://fakeapi.platzi.com)
- Playwright for E2E testing

## Getting Started

```bash
npm install
npm start
```

Open [http://localhost:3000](http://localhost:3000).

## Scripts

| Command | Description |
|---------|-------------|
| `npm start` | Run development server |
| `npm run build` | Production build |
| `npm run test:e2e` | Run Playwright E2E tests |

## API

Data is fetched from the [Platzi Fake Store API](https://fakeapi.platzi.com) (`https://api.escuelajs.co/api/v1`) using a **got-compatible client** (`got` package with a browser shim via webpack alias, since the native `got` library is Node-only).

## URL Filters

Filters and sort options are stored in the URL query string (without `useSearchParams`), so links can be shared and state survives page refresh and browser back/forward navigation.
