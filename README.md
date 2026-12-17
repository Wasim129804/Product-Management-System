# Product Management System

Web Technologies | Assignment 04 | CSC336

## Run in VS Code on Windows

1. Install Node.js 24 LTS and MongoDB Community Server. Install MongoDB as a Windows service. Check that MongoDB is running in services.msc.
2. Open the folder containing backend and frontend in VS Code.
3. In Terminal > New Terminal, run the backend commands below. Wait for "MongoDB connected".
4. Keep that terminal open. Open another terminal from the project root and run the frontend commands.
5. Open the Local URL printed by Vite, normally http://localhost:5173. Keep both terminals running.

### Backend

```sh
cd backend
npm install
npm start
```

### Frontend

```sh
cd frontend
npm install
npm run dev
```

Skip npm install on later runs if dependencies have not changed. Press Ctrl+C in each terminal to stop it.
If PowerShell blocks npm.ps1, use a Command Prompt terminal in VS Code.

## How React communicates with the backend

When the page opens, React uses fetch to send GET /api/products. Vite forwards the request to Express on port 5000. Express uses Mongoose to read products from MongoDB and returns a JSON array. React displays each product in a table.

When the user submits the form, React sends the name, numeric price and category as JSON in POST /api/products. Express validates the fields and saves the product using Mongoose. The server returns the saved product with its database ID. React adds it to the top of the list.

## Check the result

Add Wireless Mouse, 1500, Electronics. Refresh the browser. The product should still appear. You can also open http://127.0.0.1:5000/api/products to see the stored data. Screenshots use sample products. A fresh local database starts empty.

The default database is mongodb://127.0.0.1:27017/productDB. No configuration is needed for a standard local setup. To change it, copy backend/.env.example to backend/.env and set MONGO_URI. Keep .env and node_modules out of GitHub.
