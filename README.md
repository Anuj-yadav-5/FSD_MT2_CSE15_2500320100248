# E-Commerce Management REST API

A backend REST API built with Node.js, Express.js and MongoDB for an e-commerce system.

## Modules
1. **Product Management** – create, read, update and delete products.
2. **Shopping Cart Management** – view a cart, add items, update quantities, remove items and clear a cart.
3. **Order Management** – place an order from a cart, view orders and update order status.

## Requirements
- Node.js and npm
- MongoDB Atlas account or local MongoDB
- VS Code
- Thunder Client (for API testing)

## Setup
1. Open this folder in VS Code.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Copy `.env.example` to `.env`.
4. Put your MongoDB connection string in `.env`:
   ```env
   PORT=5000
   MONGO_URI=your_mongodb_connection_string
   ```
5. Start the development server:
   ```bash
   npm run dev
   ```
6. Open `http://localhost:5000/`.

## API Endpoints

### Product Management
| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/products` | Add product |
| GET | `/api/products` | Get all products |
| GET | `/api/products/:id` | Get product by ID |
| PUT | `/api/products/:id` | Update product |
| DELETE | `/api/products/:id` | Delete product |

Example product JSON:
```json
{
  "productName": "Laptop",
  "category": "Electronics",
  "price": 55000,
  "stock": 10,
  "description": "Core i5 Laptop"
}
```

### Shopping Cart Management
Use a simple `userId` string to identify a user's cart (authentication is not included).
| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/cart/:userId` | View cart |
| POST | `/api/cart/:userId/items` | Add item to cart |
| PUT | `/api/cart/:userId/items/:productId` | Update item quantity |
| DELETE | `/api/cart/:userId/items/:productId` | Remove item |
| DELETE | `/api/cart/:userId` | Clear cart |

Add item JSON:
```json
{
  "productId": "PRODUCT_MONGODB_ID",
  "quantity": 2
}
```

### Order Management
| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/orders` | Place order from cart |
| GET | `/api/orders` | Get all orders |
| GET | `/api/orders/:id` | Get order by ID |
| PUT | `/api/orders/:id/status` | Update order status |

Place order JSON:
```json
{
  "userId": "user1"
}
```

Update status JSON:
```json
{
  "status": "Processing"
}
```

Allowed statuses: `Pending`, `Processing`, `Shipped`, `Delivered`, `Cancelled`.

## Suggested testing sequence
1. Create a product and copy its `_id`.
2. View all products and view the product by ID.
3. Update the product and test invalid price/stock values.
4. Add the product to a cart using `user1` as the user ID.
5. View the cart, update quantity, remove an item, or clear the cart.
6. Add an item to the cart again and place an order.
7. View all orders, view one order by ID, and update its status.

## HTTP status codes
- `200` – successful read/update/delete.
- `201` – resource created.
- `400` – invalid input or invalid ID.
- `404` – requested resource not found.
- `500` – unexpected server error.

## Notes
- This is an educational practical project, not a production-ready commerce platform.
- User IDs are plain strings; there is no login/authentication system.
- The cart and order workflows are a reasonable implementation baseline. If the assessment sheet specifies different Module 2 or Order Management fields/endpoints, adapt these routes to match the sheet exactly.
- Never commit `.env` or share database credentials.
