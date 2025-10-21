import dotenv from 'dotenv';  // Library to load environment variables from .env file
import assert from 'assert';  // Node.js built-in library to validate that values are not null/undefined
import sql from 'mssql';  // Microsoft SQL Server client library

// Load environment variables from .env file into process.env
dotenv.config();

// Extract database configuration values from environment variables
// These are set in your .env file (like SQL_SERVER=localhost, SQL_USER=sa, etc.)
const {
    SQL_SERVER,  // Your SQL Server hostname or IP address
    SQL_USER,    // Database username (usually 'sa' for SQL Server)
    SQL_PWD,     // Database password
    SQL_DB,      // Database name (like 'todo-db')
    PORT         // Server port (like 8081)
} = process.env;

// Validation: Ensure all required environment variables are provided
// If any are missing, the app will crash with a clear error message
assert(PORT, "PORT is required");        // Server port number
assert(SQL_SERVER, "SQL_SERVER is required");  // Database server location
assert(SQL_USER, "SQL_USER is required");      // Database username
assert(SQL_PWD, "SQL_PWD is required");        // Database password
assert(SQL_DB, "SQL_DB is required");          // Database name

// Configuration object that defines how to connect to the database
export const config = {
    port: PORT,  // The port our Express server will run on
    sqlConfig: {  // SQL Server specific configuration
        user: SQL_USER,      // Database username
        password: SQL_PWD,   // Database password
        database: SQL_DB,    // Which database to connect to
        server: SQL_SERVER,  // Where the database server is located

        // Connection Pool: Manages multiple database connections for performance
        pool: {
            max: 10,           // Maximum 10 connections in the pool
            min: 0,            // Minimum 0 connections (can scale down to zero)
            idleTimeoutMillis: 30000  // Close idle connections after 30 seconds
        },

        // Connection Options: Security and encryption settings
        options: {
            encrypt: true,  // Encrypt the connection (required for security)
            trustServerCertificate: true  // Trust self-signed certificates (OK for local development)
        }
    }
};

// Factory function that creates and returns a database connection pool
// This is called whenever we need to execute database queries
export const getPool = async () => {
    try {
        // Attempt to connect to the database using our configuration
        const pool = await sql.connect(config.sqlConfig);
        return pool;  // Return the connection pool for use in queries
    } catch (error) {
        // If connection fails, log the error and re-throw it
        console.log("SQL Connection Error: ", error);
        throw error;  // This will be caught by the calling code
    }
};
