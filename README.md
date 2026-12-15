# E-Commerce Management REST API

A REST API developed using **Node.js, Express.js, and MongoDB** to manage products, shopping carts, and customer orders.

## Features

- Product Management – Add, view, update, and delete products.
- Shopping Cart – Add items, update quantities, remove items, and clear cart.
- Order Management – Place orders, calculate totals, manage stock, and update order status.

## Technologies Used

- Node.js and Express.js
- MongoDB and Mongoose
- Thunder Client
- Git and GitHub
- VS Code

## Project Structure

```text
Ecommerce-Management-API/
├── config/
├── models/
│   ├── Product.js
│   ├── Cart.js
│   └── Order.js
├── routes/
│   ├── productRoutes.js
│   ├── cartRoutes.js
│   └── orderRoutes.js
├── screenshots/
├── server.js
├── package.json
├── .env.example
└── README.md
```

## Installation and Setup

**1. Install dependencies**

```bash
npm install
```

**2. Create a `.env` file**

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

**3. Start the server**

```bash
npm run dev
```

API Base URL: `http://localhost:5000`

## API Endpoints

### Product Management

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/products` | Add product |
| GET | `/api/products` | Get all products |
| GET | `/api/products/:id` | Get product by ID |
| PUT | `/api/products/:id` | Update product |
| DELETE | `/api/products/:id` | Delete product |

### Shopping Cart Management

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/cart/:userId` | View cart |
| POST | `/api/cart/:userId/items` | Add item |
| PUT | `/api/cart/:userId/items/:productId` | Update quantity |
| DELETE | `/api/cart/:userId/items/:productId` | Remove item |
| DELETE | `/api/cart/:userId` | Clear cart |

### Order Management

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/orders` | Place order |
| GET | `/api/orders` | Get all orders |
| GET | `/api/orders/:id` | Get order by ID |
| PUT | `/api/orders/:id/status` | Update order status |

## API Testing Screenshots

All API endpoints were tested using **Thunder Client**.

### 1. Product Management

**POST – Add Product**

![Add Product](screenshots/01-POST-Add-Product.png)

**GET – All Products**

![All Products](screenshots/02-GET-All-Products.png)

**GET – Product by ID**

![Product by ID](screenshots/03-GET-Product-By-ID.png)

**PUT – Update Product**

![Update Product](screenshots/04-PUT-Update-Product.png)

**DELETE – Delete Product**

![Delete Product](screenshots/05-DELETE-Product.png)

### 2. Shopping Cart Management

**POST – Add Cart Item**

![Add Cart Item](screenshots/06-POST-Add-Cart-Item.png)

**GET – View Cart**

![View Cart](screenshots/07-GET-View-Cart.png)

**PUT – Update Cart Quantity**

![Update Cart Quantity](screenshots/08-PUT-Update-Cart-Quantity.png)

**DELETE – Remove Cart Item**

![Remove Cart Item](screenshots/09-DELETE-Remove-Cart-Item.png)

**DELETE – Clear Cart**

![Clear Cart](screenshots/10-DELETE-Clear-Cart.png)

### 3. Order Management

**POST – Create Order**

![Create Order](screenshots/11-POST-Create-Order.png)

**GET – All Orders**

![All Orders](screenshots/12-GET-All-Orders.png)

**GET – Order by ID**

![Order by ID](screenshots/13-GET-Order-By-ID.png)

**PUT – Update Order Status**

![Update Order Status](screenshots/14-PUT-Update-Order-Status.png)

## HTTP Status Codes

| Code | Description |
|---|---|
| 200 | Successful request |
| 201 | Resource created |
| 400 | Invalid request |
| 404 | Resource not found |
| 500 | Internal server error |

## Notes

- Authentication is not implemented; carts use a simple `userId`.
- Never commit `.env` or expose database credentials.

## Submitted By

- Name: Anuj Yadav
- Section: CSE-15
- Course: B.Tech – Computer Science and Engineering
- College: ABES Engineering College