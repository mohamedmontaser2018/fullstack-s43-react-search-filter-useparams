# Session 43 – Search, Filter, useParams & Product Details

Rebuilt from the **iNSTANT FULL-ON-SW** recording *"session-43_2026-11-29_Search&Filter&UseParams&Details Of products"* (instant37 app).

## What the session covered
- **Search input** above the products (`col-md-10 m-auto`), a second `useState` for `search`.
- Two ways to search: `onChange={getValue}` (while typing) and a **Search button** that reads the input by id.
- **Filter with a ternary inside `map`** – `search == "" || item.title.toLowerCase().includes(search.toLowerCase()) ? (card) : null`.
- A **Details** button per product (`<NavLink to={`/details/${item.id}`}>` with a Font Awesome eye icon).
- New route `/details/:sayed` and `DetailsPage` reading the parameter with **`useParams()`**.
- Loading the products in the details page and showing `text[sayed - 1]`; fixing the *"cannot read properties of undefined"* error by rendering only when data exists (`text.length == 0 ? null : (…)`).
- Product fields: title, brand, category, stock, discountPercentage, rating, price, id + *Continue Shopping* link.

## Project
Home, `/product` (search + filter) and `/details/:sayed` (single product from `https://dummyjson.com/products/:id`).

```bash
npm install
npm run dev
```
