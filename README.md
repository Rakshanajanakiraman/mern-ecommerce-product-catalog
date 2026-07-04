# FullStack E-Commerce Product Catalog

A MERN-stack product catalog scaffold: browse, search, filter, cart, checkout, order
history, and an admin dashboard for managing products, orders, and users.

This is a **working starter**, not a finished production app — it's structured so every
feature in the original spec has a clear home to build into.

## Tech stack

| Layer      | Choice                                      |
|------------|----------------------------------------------|
| Frontend   | React 18, Vite, React Router DOM, Tailwind CSS |
| State      | Context API + custom hooks                   |
| Backend    | Node.js, Express.js                           |
| Database   | MongoDB Atlas + Mongoose                      |
| Auth       | JWT + bcrypt, role-based (customer/admin)     |
| Deploy     | Frontend → Vercel · Backend → Render · DB → Atlas |

## Folder structure

```
FullStack-Ecommerce/
  server/
    config/db.js
    models/            User, Product, Category, Cart, Order, Wishlist, Review
    middleware/        auth (JWT), admin (role check), error handler
    controllers/        auth, product, category, cart, order, user
    routes/
    utils/generateToken.js
    server.js
  client/
    src/
      components/      layout/ (Navbar, Footer), common/ (Button, Loading, EmptyState, ProtectedRoute), product/ (ProductCard)
      layouts/          MainLayout.jsx
      pages/            Home, Products, ProductDetail, Categories, Cart, Wishlist, Login, Register, Profile, Orders, About, Contact, NotFound, admin/Dashboard
      context/          Auth, Cart, Theme, Wishlist, Product
      hooks/            useAuth, useCart, useTheme, useWishlist, useFetch, useDebounce, useLocalStorage
      services/         api.js (axios instance), authService, productService, cartService, orderService
      routes/AppRoutes.jsx
      constants/, utils/
```

## What's implemented

- **Auth**: register/login/logout, JWT stored client-side, protected + admin-only routes,
  password hashing with bcrypt.
- **Products**: list with text search, category/brand/rating/price filters, sort, pagination;
  product detail page with image gallery and specifications.
- **Cart**: server-persisted per user, quantity update/remove, tax + shipping + discount
  calculation, free-shipping threshold.
- **Orders**: place an order from the cart, order history, admin status updates.
- **Wishlist**: stored in localStorage via `useLocalStorage`, toggle from any product card.
- **Admin dashboard**: tabbed overview/products/orders/users with delete product and
  order-status controls.
- **Routing**: lazy-loaded route components (code splitting), nested layout route, dynamic
  `/product/:id` route, protected and admin-only route wrappers.
- **Accessibility**: labeled form fields, `aria-live`/`role="status"` on loading and error
  states, visible focus rings, `aria-current` on active nav/tabs.
- **Dark mode**: class-based Tailwind dark mode via `ThemeContext`, persisted to localStorage.

## What's stubbed / needs to be built out

These were in the spec but are left as clear extension points rather than fully built,
so you can prioritize:

- Reviews & star ratings UI (schema exists, no endpoints/UI yet)
- Recently viewed / related / featured product logic (Home just shows top-rated)
- Search suggestions / autocomplete
- Cloudinary image upload (models store plain URL strings for now)
- Admin product create/edit forms (delete is wired up; add/edit forms are not)
- Newsletter signup, FAQ, privacy policy, terms pages
- PWA / offline caching

## Installation

Requires Node.js 18+.

```bash
# Backend
cd server
npm install
cp .env.example .env   # fill in MONGODB_URI and JWT_SECRET
npm run dev             # http://localhost:5000

# Frontend
cd client
npm install
cp .env.example .env    # set VITE_API_URL if not default
npm run dev              # http://localhost:5173
```

## Environment variables

**server/.env**
```
PORT=5000
MONGODB_URI=mongodb+srv://<user>:<password>@cluster.mongodb.net/ecommerce
JWT_SECRET=replace_with_a_long_random_secret
JWT_EXPIRES_IN=7d
NODE_ENV=development
CLIENT_URL=http://localhost:5173
```

**client/.env**
```
VITE_API_URL=http://localhost:5000/api
```

## API endpoints

| Method | Path | Auth |
|--------|------|------|
| POST | `/api/auth/register` | – |
| POST | `/api/auth/login` | – |
| GET  | `/api/auth/profile` | user |
| GET  | `/api/products` | – (search, category, brand, minPrice, maxPrice, minRating, sort, page, limit) |
| GET  | `/api/products/:id` | – |
| POST | `/api/products` | admin |
| PUT  | `/api/products/:id` | admin |
| DELETE | `/api/products/:id` | admin |
| GET  | `/api/categories` | – |
| POST | `/api/categories` | admin |
| GET  | `/api/cart` | user |
| POST | `/api/cart` | user |
| PUT  | `/api/cart` | user |
| DELETE | `/api/cart` | user |
| GET  | `/api/orders` | user (own) / admin (all) |
| POST | `/api/orders` | user |
| PUT  | `/api/orders/:id` | admin |
| GET  | `/api/users` | admin |
| PUT  | `/api/users/:id` | user (self) / admin (any) |

## Deployment steps

1. **Database**: create a MongoDB Atlas cluster, whitelist your deploy IPs (or `0.0.0.0/0`
   for simplicity), and copy the connection string into `MONGODB_URI`.
2. **Backend → Render**: new Web Service, root directory `server`, build command
   `npm install`, start command `npm start`, add the env vars from above.
3. **Frontend → Vercel**: import the repo, root directory `client`, framework preset
   "Vite", set `VITE_API_URL` to your Render backend's `/api` URL.
4. Update `CLIENT_URL` on the backend to your deployed Vercel URL for CORS.

## License

MIT

## Author

Your name here.
