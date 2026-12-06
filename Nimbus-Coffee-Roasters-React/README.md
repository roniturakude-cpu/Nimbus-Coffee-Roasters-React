# Nimbus Coffee Roasters — React 18 Specialty Coffee Storefront

**Tagline:** *Experience the Perfect Cup Every Day*  
**Internship Deliverable:** Datalogy Software Web Development Internship — Task 4

A modern, accessible, responsive single-page application (SPA) for **Nimbus Coffee Roasters** (Nagpur), rebuilt from Task 3 using **React 18**, **Vite**, **React Router**, **Context API + `useReducer`**, **CSS Modules**, and a **json-server** Mock REST API.

---

## Project Overview

This project upgrades the original vanilla HTML/CSS/JS Task 3 site into a modular React 18 architecture while preserving the original **NIMBUS** wordmark, warm coffee palette (`#6f4e37`, `#faf8f5`, `#2E1A12`, `#E3B04B`), Poppins typography, Nagpur store details, and the CSS-only footer tooltip easter egg.

---

## Features

- **Preserved Brand & Theme System**: Sticky responsive navigation with `NavLink` active indicators, dark/light theme toggle persisted in `localStorage`, and the Task 3 CSS-only tooltip easter egg in the footer.
- **Home Page**: Hero banner, About story, Featured Coffee selection (fetched from API), Brew Tip of the Day (`useFetch` + `AbortController` + graceful offline fallback), accessible Testimonials Carousel (auto-rotate, pause on hover/focus, keyboard arrows), Location & Opening Hours with map, and Newsletter signup.
- **Interactive Menu (`/menu`)**: 12+ coffee products across 4 categories (`Espresso Bar`, `Cold Coffee`, `Signature Brews`, `Coffee Beans`) with debounced search (`useDebounce`), category filters, price/name sorting, URL query param sync (`useSearchParams`), loading shimmer skeletons, error retry, and empty state.
- **Product Details (`/menu/:id`)**: Dynamic route with roast profile, bean origin, quantity selector, Add to Cart with toast notification, and unknown product ID handling.
- **Global Cart & Accessible Mini-Cart Drawer**: Powered by `CartContext` + `useReducer` (`ADD_ITEM`, `REMOVE_ITEM`, `SET_QTY`, `CLEAR`), persisted via `useLocalStorage`, with derived Subtotal, 5% GST Tax, and Final Total. Drawer includes a keyboard focus trap, `Escape` key closing, and focus return to the trigger button.
- **Validated Checkout & Order Confirmation (`/checkout`, `/order/:id`)**: Custom `useForm` hook with blur validation, change-after-first-touch validation, `aria-invalid`, `aria-describedby`, API `POST /orders`, cart preservation on API failure, and receipt page.
- **Order History (`/orders`)**: Lists placed orders with `PATCH /orders/:id` cancellation and `DELETE /orders/:id` removal (with confirmation prompt, optimistic UI updates, and automatic rollback on failure).
- **Performance & Resilience**: `React.lazy` + `Suspense` route-level code splitting, top-level `ErrorBoundary`, accessible route-change announcements, and a 404 fallback page.
- **Automated Testing**: Unit and integration tests using **Vitest** and **React Testing Library**.

---

## Technologies Used

- **Frontend:** React 18, Vite, React Router DOM v6, JavaScript ES6+
- **State Management:** React Context API + `useReducer` + custom hooks
- **Styling:** CSS Modules + CSS Custom Properties (`tokens.css`, `global.css`, `animations.css`)
- **Mock Backend:** `json-server` (`db.json`)
- **Testing & Quality:** Vitest, React Testing Library, `@testing-library/jest-dom`, `@testing-library/user-event`, ESLint

*(Strictly zero external UI/CSS/state/HTTP/form/animation libraries used.)*

---

## Installation Instructions

1. **Clone the repository:**
   ```bash
   git clone <your-github-repo-url>
   cd Nimbus-coffee-React
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Create your local environment file (optional, defaults already match local dev):**
   ```bash
   cp .env.example .env
   ```

---

## Running the Application Locally

You need **two terminal windows** running simultaneously for full API functionality:

1. **Terminal 1 — Start the Mock REST API (`json-server` on port `3001`):**
   ```bash
   npm run api
   ```

2. **Terminal 2 — Start the React + Vite dev server:**
   ```bash
   npm run dev
   ```
   Open the URL shown in the terminal (usually `http://localhost:5173`).

### Other Useful Scripts

| Script | Purpose |
| :--- | :--- |
| `npm run dev` | Start Vite development server |
| `npm run api` | Start `json-server --watch db.json --port 3001` |
| `npm run build` | Create production bundle in `dist/` |
| `npm run preview` | Preview production build locally |
| `npm run test` | Run Vitest + React Testing Library test suite |
| `npm run lint` | Run ESLint across the project |

---

## Folder Structure

```text
Nimbus-coffee-React/
├── db.json                    # json-server database (12 products + orders array)
├── index.html                 # Entry HTML with Google Font Poppins
├── netlify.toml               # Netlify SPA redirect + static fallback build config
├── vercel.json                # Vercel SPA rewrite config
├── package.json
├── vite.config.js             # Vite + Vitest configuration
├── public/
│   └── images/                # Coffee product & brand photography
└── src/
    ├── assets/                # Imported static brand images
    ├── components/            # Reusable single-responsibility UI components
    ├── context/               # CartContext, cartReducer, ThemeContext, ToastContext
    ├── data/                  # Static read-only fallback data for static deployments
    ├── hooks/                 # Custom hooks (useLocalStorage, useFetch, useForm, useDebounce)
    ├── pages/                 # Route-level pages (Home, About, Menu, ProductDetail, Cart, Checkout, OrderConfirmation, Orders, Contact, NotFound)
    ├── services/              # Centralized API service (api.js)
    ├── styles/                # Global CSS tokens, base rules, and CSS animations
    ├── tests/                 # Vitest + React Testing Library tests
    └── utils/                 # Validation, currency math, and constants
```

---

## Mock REST API Endpoints (`db.json`)

All HTTP calls are centralized in [`src/services/api.js`](src/services/api.js), checking `response.ok` and throwing descriptive error messages:

| Method | Endpoint | Purpose |
| :--- | :--- | :--- |
| `GET` | `/products` | Fetch all 12+ coffee products |
| `GET` | `/products/:id` | Fetch single product details |
| `GET` | `/orders` | Fetch order history |
| `POST` | `/orders` | Submit a new order from checkout |
| `PATCH` | `/orders/:id` | Cancel an order (`{ status: "Cancelled" }`) |
| `DELETE` | `/orders/:id` | Permanently delete an order |

---

## Architecture Explanation

### 1. Context API & `useReducer` (`CartContext`)
- Cart mutations live in a pure reducer ([`src/context/cartReducer.js`](src/context/cartReducer.js)) handling `ADD_ITEM`, `REMOVE_ITEM`, `SET_QTY`, and `CLEAR`.
- [`src/context/CartContext.jsx`](src/context/CartContext.jsx) wraps the reducer, syncs `items` to `localStorage` via `useLocalStorage`, and exposes drawer open/close state with focus restoration.
- **Derived state rule:** `itemCount`, `subtotal`, `tax` (5% GST), and `total` are calculated with `useMemo` in [`src/utils/currency.js`](src/utils/currency.js) — never stored redundantly in state.

### 2. Custom Hooks
- **`useLocalStorage(key, initialValue)`**: Safely reads/writes JSON in `localStorage` with lazy initialization.
- **`useFetch(fetcher, deps, options)`**: Handles `loading`, `data`, `error`, `refetch`, and `AbortController` cleanup on unmount or re-fetch.
- **`useForm({ initialValues, validate, onSubmit })`**: Controlled form state with blur validation, change validation after first touch, `isSubmitting` lock, and `getFieldProps()` for `aria-invalid` and `aria-describedby`.
- **`useDebounce(value, delay)`**: Delays search query updates by `300ms` so URL updates and filtering stay smooth while typing.

### 3. Environment Variables

| Variable | Default | Description |
| :--- | :--- | :--- |
| `VITE_API_BASE_URL` | `http://localhost:3001` | Base URL for `json-server` |
| `VITE_USE_STATIC_FALLBACK` | `false` | When `"true"`, serves products from static `db.json` fallback |

---

## Deployment Instructions (Netlify / Vercel)

1. Push your repository to GitHub.
2. Import the repository into **Netlify** or **Vercel**.
3. Set the environment variable in your hosting dashboard:
   - `VITE_USE_STATIC_FALLBACK=true` *(already pre-configured in `netlify.toml` for Netlify)*
4. Build command: `npm run build`, Output directory: `dist`.

### Known Limitations in Static Hosting
Because Netlify and Vercel host static frontend files, `json-server` cannot run as a persistent backend on static hosting. When `VITE_USE_STATIC_FALLBACK=true`:
- **Menu browsing, search, filtering, sorting, product details, cart, and theme persistence** work 100% normally using the bundled read-only `db.json` product catalog.
- **Order submission (`POST /orders`) and Order History mutations (`PATCH` / `DELETE`)** display a clear message explaining that `npm run api` (`json-server`) is required locally for live order storage.
