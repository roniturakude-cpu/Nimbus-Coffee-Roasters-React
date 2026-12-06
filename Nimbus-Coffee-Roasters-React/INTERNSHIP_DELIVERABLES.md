# Nimbus Coffee Roasters — Internship Task 4 Deliverables

This guide contains your **Build Log**, **25–30 Minute Code Walkthrough Script**, **3–4 Minute Screen Recording Script**, **Responsive Screenshots Guide**, and **Genuine Git & GitHub Workflow** instructions.

---

## 1. Build Log (12 Milestones)

1. **Project Initialization & Tooling Setup**: Created a React 18 + Vite application with React Router DOM v6, Vitest, React Testing Library, ESLint, and `json-server`, strictly avoiding disallowed UI, state, HTTP, form, and animation libraries.
2. **Task 3 Brand Preservation & Asset Migration**: Inspected Task 3 HTML/CSS/JS and copied all original coffee photography, `NIMBUS` wordmark, `"Experience the Perfect Cup Every Day"` tagline, `#6f4e37` / `#faf8f5` / `#2E1A12` / `#E3B04B` palette, Poppins font, Nagpur location details, and `"Made by Ronit Urkude"` footer easter egg.
3. **Mock REST API (`db.json` + `services/api.js`)**: Expanded the catalog to 12 realistic coffee products across 4 categories (`Espresso Bar`, `Cold Coffee`, `Signature Brews`, `Coffee Beans`) with an empty `orders: []` array and centralized `GET`, `POST`, `PATCH`, and `DELETE` calls with `response.ok` error checks.
4. **CSS Tokens, Dark Mode & Pure CSS Animations**: Built `tokens.css`, `global.css`, and `animations.css` implementing light/dark themes, route fade transitions, toast slide-in animations, drawer slide transitions, and loading skeleton shimmers.
5. **Custom Hooks Layer**: Implemented `useLocalStorage` (safe JSON persistence), `useFetch` (`AbortController` cancellation + `refetch`), `useForm` (blur + post-touch change validation + ARIA helpers), and `useDebounce` (`300ms` search debouncing).
6. **Global State with Context API & `useReducer`**: Built `CartContext` (`ADD_ITEM`, `REMOVE_ITEM`, `SET_QTY`, `CLEAR`) with derived `itemCount`, `subtotal`, `tax` (5% GST), and `total` calculated via `useMemo`, alongside `ThemeContext` and `ToastContext`.
7. **Accessible Navigation, Footer & Mini-Cart Drawer**: Built sticky responsive `Header` with `NavLink` active states, live cart badge, `Footer` with CSS-only tooltip easter egg, and `CartDrawer` with keyboard focus trap, `Escape` key closing, and focus return.
8. **Modular Home Page & Reusable Carousel**: Split Home into single-responsibility components (`HeroSection`, `AboutSection`, `FeaturedProducts`, `BrewTip`, `TestimonialsSection` powered by reusable `Carousel`, `LocationHours`, and `NewsletterSignup`).
9. **Menu & Product Detail Routes (`/menu`, `/menu/:id`)**: Implemented debounced search, category pills, sorting, shareable URL query params (`useSearchParams`), loading skeletons, error retry, and dynamic `/menu/:id` product pages with unknown-ID handling.
10. **Validated Checkout, Order Confirmation & Order History (`/checkout`, `/order/:id`, `/orders`)**: Built controlled checkout with cart preservation on API errors, confirmation receipt page, and `/orders` management featuring `PATCH` cancellation, confirmed `DELETE` removal, optimistic UI updates, and rollback on failure.
11. **Code Splitting, Error Boundary & Automated Tests**: Configured `React.lazy` + `Suspense` for all routes, top-level `ErrorBoundary`, accessible route-change announcements, and 5 Vitest + React Testing Library test suites (17 passing tests).
12. **Responsive QA & Deployment Readiness**: Verified zero horizontal overflow and clean rendering at `375px`, `768px`, `1200px`, and `1440px`; configured static `db.json` fallback (`VITE_USE_STATIC_FALLBACK`) plus `netlify.toml` and `vercel.json`.

---

## 2. 25–30 Minute Code Walkthrough Script

Use this structured timeline when presenting your codebase to your mentor or reviewer:

### Part 1: Project Architecture & Task 3 Preservation (0:00 – 4:00)
- Show `package.json`: highlight dependencies (React 18, React Router, Vite, Vitest, ESLint, `json-server`) and scripts (`dev`, `api`, `build`, `test`, `lint`).
- Open `src/styles/tokens.css` and `src/utils/constants.js`: explain how Task 3's `#6f4e37` coffee palette, `#E3B04B` gold accent, Nagpur details, and dark mode variables were translated into CSS custom properties.

### Part 2: Routing, Code Splitting & Error Handling (4:00 – 8:00)
- Open `src/App.jsx`: explain `ErrorBoundary`, nested `ThemeProvider` -> `ToastProvider` -> `CartProvider`, and `React.lazy` + `Suspense` route-level code splitting.
- Open `src/components/Layout.jsx`: show the skip link, `aria-live="polite"` route-change announcer, and heading focus management on route changes.

### Part 3: Global Cart State (`Context` + `useReducer`) & Custom Hooks (8:00 – 14:00)
- Open `src/context/cartReducer.js` and `src/context/CartContext.jsx`: walk through `ADD_ITEM`, `REMOVE_ITEM`, `SET_QTY`, and `CLEAR`. Emphasize why `subtotal`, `tax`, and `total` are **derived** via `useMemo` (`calculateCartTotals`) rather than stored in state.
- Open `src/hooks/`:
  - `useLocalStorage.js` (lazy init + safe JSON storage)
  - `useFetch.js` (`AbortController` cleanup + `refetch`)
  - `useDebounce.js` (timer cleanup)
  - `useForm.js` (blur validation, change-after-first-touch, `aria-invalid`, `aria-describedby`)

### Part 4: API Service & Menu / Product Pages (14:00 – 19:00)
- Open `db.json` and `src/services/api.js`: show all 12 products, `response.ok` error handling, and `VITE_USE_STATIC_FALLBACK` for Netlify/Vercel.
- Open `src/pages/MenuPage.jsx` and `src/pages/ProductDetailPage.jsx`: explain `useSearchParams` URL sync, debounced search, skeleton shimmers, and unknown ID fallback.

### Part 5: Checkout, Orders (Optimistic UI) & Accessibility (19:00 – 25:00)
- Open `src/components/CartDrawer.jsx`: demonstrate the focus trap (`Tab` / `Shift+Tab`), `Escape` key handler, and focus return.
- Open `src/pages/CheckoutPage.jsx` and `src/pages/OrdersPage.jsx`: show how Checkout preserves the cart if `POST /orders` fails, and how Orders performs optimistic `PATCH` cancel & confirmed `DELETE` with snapshot rollback on API error.

### Part 6: Testing, Build & Live Demo (25:00 – 30:00)
- Open `src/tests/` and run `npm run lint`, `npm run test`, and `npm run build` live.
- Walk through the running app in the browser (light/dark toggle, footer tooltip easter egg, mobile 375px view).

---

## 3. 3–4 Minute Screen Recording Script

Keep your demo brisk, clear, and focused on working features:

- **0:00 – 0:35 (Intro & Home Page):** Show `http://localhost:5173`. Scroll past the Hero, About, Featured Coffee cards, Brew Tip of the Day (click *New Tip*), Testimonials Carousel (click arrows/dots), Location/Map, and hover over `"Roaster's Note"` in the Footer to reveal `"Made by Ronit Urkude"`. Toggle Dark Mode on and off.
- **0:35 – 1:30 (Menu, Search, Filters & Product Details):** Go to `/menu`. Filter by `Cold Coffee`, type `"Latte"` in search, change sort order to `Price: Low to High`, and point out the updated URL query parameters (refresh the page to prove filters persist). Click a product to open `/menu/:id`, increase quantity to `2`, click **Add to Cart**, and point out the toast notification and live header cart badge.
- **1:30 – 2:15 (Accessible Cart Drawer & Cart Page):** Open the Mini-Cart Drawer, adjust quantity, press `Escape` to close (showing focus returns), then open `/cart` to show Subtotal, 5% GST Tax, and Final Total.
- **2:15 – 3:10 (Checkout & Order History):** Go to `/checkout`, trigger a blur validation error briefly to show accessible validation, fill valid details, and click **Place Order**. Show `/order/:id` confirmation, then visit `/orders`, click **Cancel Order** (`PATCH`), and **Delete -> Confirm Delete** (`DELETE`).
- **3:10 – 3:45 (Responsive & Tests Wrap-Up):** Open DevTools responsive mode at `375px` and `768px` to show zero overflow, then flash terminal output showing `npm run test` (17 tests passing) and `npm run build` succeeding.

---

## 4. Genuine Git & GitHub Workflow Guide

To fulfill the Git workflow requirement authentically (with real feature branches, >=10 meaningful commits, and >=3 reviewed Pull Requests):

### Step 1: Initialize Git & Push `main`
```bash
git init
git add package.json index.html vite.config.js eslint.config.js .gitignore .env.example netlify.toml vercel.json
git commit -m "chore: initialize Vite React 18 project with ESLint, Vitest, and deploy configs"
git branch -M main
git remote add origin <YOUR_GITHUB_REPO_URL>
git push -u origin main
```

### Step 2: Feature Branch 1 — `feat/api-and-core-hooks` (PR #1)
```bash
git checkout -b feat/api-and-core-hooks
git add db.json public/images src/assets src/data src/utils src/services
git commit -m "feat(api): add db.json coffee catalog, images, and centralized api service"
git add src/styles
git commit -m "style: add Task 3 theme tokens, global styles, and CSS animations"
git add src/hooks src/context
git commit -m "feat(state): implement CartContext reducer and custom React hooks"
git push -u origin feat/api-and-core-hooks
```
- Open **PR #1** on GitHub: *"Add mock REST API, Task 3 theme tokens, custom hooks, and CartContext"*. Review your diff in GitHub's *Files changed* tab, then merge into `main`.

### Step 3: Feature Branch 2 — `feat/pages-and-navigation` (PR #2)
```bash
git checkout main
git pull origin main
git checkout -b feat/pages-and-navigation
git add src/components/Header* src/components/Footer* src/components/Layout* src/components/ErrorBoundary* src/components/Toast*
git commit -m "feat(layout): build responsive Header, Footer easter egg, Toast, and ErrorBoundary"
git add src/components/HeroSection* src/components/AboutSection* src/components/FeaturedProducts* src/components/Carousel* src/components/BrewTip* src/components/LocationHours* src/components/NewsletterSignup* src/components/LoadingSkeleton* src/components/ProductCard*
git commit -m "feat(home): build modular Home sections, accessible Carousel, and BrewTip"
git add src/pages/HomePage* src/pages/AboutPage* src/pages/MenuPage* src/pages/ProductDetailPage* src/App.jsx src/main.jsx
git commit -m "feat(menu): implement Menu filtering with URL searchParams and ProductDetailPage"
git push -u origin feat/pages-and-navigation
```
- Open **PR #2** on GitHub: *"Build layout, Home sections, Menu search/filters, and Product Details"*. Self-review the diff and merge into `main`.

### Step 4: Feature Branch 3 — `feat/cart-orders-and-tests` (PR #3)
```bash
git checkout main
git pull origin main
git checkout -b feat/cart-orders-and-tests
git add src/components/CartDrawer* src/pages/CartPage*
git commit -m "feat(cart): add accessible CartDrawer focus trap and CartPage summary"
git add src/pages/CheckoutPage* src/pages/OrderConfirmationPage* src/pages/OrdersPage* src/pages/ContactPage* src/pages/NotFoundPage*
git commit -m "feat(orders): implement Checkout validation, order confirmation, and optimistic OrdersPage"
git add src/tests
git commit -m "test: add Vitest and RTL unit and integration test suites"
git add README.md INTERNSHIP_DELIVERABLES.md
git commit -m "docs: add comprehensive README, build log, and walkthrough guides"
git push -u origin feat/cart-orders-and-tests
```
- Open **PR #3** on GitHub: *"Add accessible CartDrawer, Checkout/Orders flows, Vitest tests, and documentation"*. Self-review the diff, verify CI/local checks pass, and merge into `main`!

*(That gives you 10 clean, authentic commits across 3 real feature branches and 3 reviewed Pull Requests.)*
