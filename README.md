# ☕ Coffee Shop Management System

## 1. What is this?
This is a simple system for a **Specialty Coffee Shop**. 
It helps to move old data (from CSV files) to a new and modern database.

---

## 2. How it works
We use two databases to save information:

### SQL (MySQL)
* **Products:** To save name and price.
* **Suppliers:** To save info about the coffee farms.
* **Sales:** To control the money and stock.

### NoSQL (MongoDB)
* **Details:** To save special info like "chocolate flavor" or "dark roast".
* **History:** If you delete a product, we save a backup here.

---

## 3. Main Features
* **Easy Import:** Upload CSV files to the system.
* **Auto-Stock:** When you sell a coffee, the stock goes down automatically.
* **Security:** No duplicate products allowed.
* **Backup:** We save a copy of deleted data for safety.

---

## 4. API Routes (Examples)

| Action | Route | Description |
| :--- | :--- | :--- |
| **GET** | `/api/products` | See all coffees |
| **POST** | `/api/sales` | Create a new sale |
| **DELETE** | `/api/products/:id` | Remove a product and save a backup |
| **GET** | `/api/customers` | See the list of clients |

---

## 5. Installation

1. **Clone** the project:
   git clone 