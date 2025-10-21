import express from 'express'  // Web framework for building APIs
import sql from 'mssql';  // Microsoft SQL Server client library
import dotenv from 'dotenv';  // Loads environment variables from .env file
import { getPool } from './db/config';  // Our database connection factory

// Create an Express application instance - this is our web server
const app = express();

// Load environment variables from .env file (like database credentials, port number)
dotenv.config();

// Middleware: Automatically parse JSON data from incoming HTTP requests
// This allows us to read JSON data sent by clients (like Postman or frontend apps)
app.use(express.json());

// Route Handler: Root endpoint - when someone visits http://localhost:8081/
// The underscore (_) means we ignore the request parameter since we don't need it
app.get('/', (_, res) => {
    res.send("Hello, express API is running...");
});

// API Endpoint: Get all users from database
// When someone visits http://localhost:8081/users
app.get('/users', (req, res) => {
    // Step 1: Get database connection pool (reuses connections for performance)
    getPool().then(pool => {
        // Step 2: Create a database request and execute SQL query
        return pool.request().query('SELECT * FROM Users');
    }).then(result => {
        // Step 3: Send the query results back as JSON to the client
        res.json(result.recordset);  // recordset contains the actual data rows
    }).catch(err => {
        // Step 4: If anything goes wrong, log the error and send error response
        console.log("SQL error", err);
        res.status(500).send("Server error");  // HTTP 500 = Internal Server Error
    });
});

// API Endpoint: Get all todos from database
// When someone visits http://localhost:8081/todos
app.get('/todos', (req, res) => {
    // Same pattern as /users endpoint but for Todos table
    getPool().then(pool => {
        return pool.request().query('SELECT * FROM Todos');
    }).then(result => {
        res.json(result.recordset);
    }).catch(err => {
        console.log("SQL error", err);
        res.status(500).send("Server error");
    });
});

// Get port from environment variables, or use 8081 as default
const port = process.env.PORT || 8081;

// Start the server and listen for incoming HTTP requests
app.listen(port, () => {
    console.log(`Server is running on port: http://localhost:${port}`);
});

// Test database connection when the server starts
// This runs once when the app starts, not on every request
getPool()
    .then(() => console.log("Database connected"))  // Success message
    .catch((err: any) => console.log("Database connection failed: ", err));  // Error message
