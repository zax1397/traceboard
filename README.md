# traceboard — Mechanical Keyboard Shop

A product listing + shopping cart built with **React only** — no UI kit, no
icon library, no chart library, no CSS framework. Every visual (keycaps,
switches, deskmats) is drawn with plain CSS instead of product photos, so the
whole thing runs with zero image assets.

## Why this project

Pairs well with a dashboard-style portfolio piece: this one shows state
management, filtering/search, and a cart flow — the core mechanics behind any
real e-commerce front end — without leaning on a component library to do the
work for you.

## Features

- **Product catalog** — keyboards, switches, keycaps, and deskmats with
  category filtering and live search
- **Cart** — add/remove items, adjust quantity, running subtotal, all via
  React state (Context API, no Redux/Zustand)
- **Custom CSS product art** — a `ProductSwatch` component renders a
  keycap, switch, or deskmat shape from color tokens per product — the
  signature visual device instead of stock photography

## Tech stack

- React 18 + Vite
- Plain CSS with custom properties — no Tailwind, no component library
- `useContext` + `useState` for cart state — no external state library

## Getting started

```bash
npm install
npm run dev
```

Open the local URL Vite prints (usually `http://localhost:5173`).

Build for production:

```bash
npm run build
npm run preview
```

## Project structure

```
src/
  components/
    Header.jsx         # logo + cart trigger
    FilterBar.jsx       # category tabs + search input
    ProductGrid.jsx      # grid layout + empty state
    ProductCard.jsx      # single product tile
    ProductSwatch.jsx    # CSS-drawn keycap/switch/mat art
    CartDrawer.jsx        # slide-in cart panel
  context/
    CartContext.jsx      # cart state via Context API
  data/
    products.js          # mock product catalog
  App.jsx
  index.css              # design tokens + styles
```

## Ideas to extend

- [ ] Persist cart to `localStorage` between sessions
- [ ] Add a product detail view/modal
- [ ] Add sort (price, name) alongside filtering
- [ ] Swap the mock catalog for a real API (Fake Store API, Shopify Storefront API, or your own backend)
