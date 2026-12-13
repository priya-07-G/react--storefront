# Shelf: React E-Commerce Storefront

A responsive online store front end built with React. It shows real product data from the [Fake Store API](https://fakestoreapi.com). Users can browse products, search, filter, sort, view details and manage a shopping cart.

**Live link:** https://your-project-name.vercel.app

**GitHub repository:** https://github.com/priya-07-G/react-storefront

---

## Features

- Product listing with image, title, price and rating (fetched from the API)
- Loading indicator and friendly error message
- Product details page at `/product/:id`
- Add to cart from the product cards and the details page
- Cart page with quantity increase, decrease and remove
- Item total and grand total
- Live cart count badge in the navbar
- Cart saved in localStorage, so it stays after a refresh
- Category filter, search by title and sort by price
- Empty cart message with a "Continue Shopping" link
- 404 page for unknown routes
- Responsive layout for mobile, tablet and desktop

---

## Tech Stack

- React (Vite)
- React Router
- Context API for cart state
- Plain CSS
- Fake Store API
- Git and GitHub
- Vercel for hosting

---

## Pages

| Route | Page |
|-------|------|
| `/` | Home and product listing |
| `/product/:id` | Product details |
| `/cart` | Shopping cart |
| `*` | 404 Not Found |

---

## Screenshots

### Desktop

**Home page**
![alt text](<Screenshot 2026-12-13 212347.png>)

**Product details page**
![alt text](<Screenshot 2026-12-13 213851.png>)
**Cart page**
![alt text](<Screenshot 2026-12-13 212840.png>)
### Mobile

**Home page**

![alt text](<Screenshot 2026-12-13 213511.png>)

**Cart page**

![alt text](<Screenshot 2026-12-13 214006.png>)

---

## Setup Steps

1. Clone the repository:

   ```
   git clone https://github.com/priya-07-G/react-storefront.git
   ```

2. Go into the project folder:

   ```
   cd react-storefront
   ```

3. Install the packages:

   ```
   npm install
   ```

4. Start the app:

   ```
   npm run dev
   ```

5. Open the link shown in the terminal (usually `http://localhost:5173`).

---

## Folder Structure

```
src/
├── components/
│   ├── Navbar.jsx
│   ├── ProductCard.jsx
│   └── Status.jsx
├── context/
│   └── CartContext.jsx
├── pages/
│   ├── Home.jsx
│   ├── ProductDetails.jsx
│   ├── Cart.jsx
│   └── NotFound.jsx
├── App.jsx
├── main.jsx
└── index.css
```

---

## API Used

Base URL: `https://fakestoreapi.com`

- `GET /products`: all products
- `GET /products/:id`: single product
- `GET /products/categories`: all categories
- `GET /products/category/:categoryName`: products by category

---

## AI Usage Note

AI tools were used for ideas, debugging help and explanations. I read and understood the code I submitted.

- Used AI to: (write here, for example "plan the project structure and explain the Context API")
- Used AI to: (write here, for example "debug the cart quantity logic")