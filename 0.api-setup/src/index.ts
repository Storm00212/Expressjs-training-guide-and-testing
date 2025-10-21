import express from 'express'  // Import the Express.js framework - this is our web server library

const app = express();  // Create an Express application instance - this is our main server object

// Middleware: This tells Express to automatically parse JSON data sent in HTTP requests
// Without this, we couldn't read JSON data from POST/PUT requests
app.use(express.json());

// Route Handler: This defines what happens when someone visits the root URL ("/")
// HTTP GET request to "/" will trigger this function
app.get('/', (req, res) => {
    // req = request object (contains info about the incoming request)
    // res = response object (used to send data back to the client)
    res.send("Hello, express API is running...");  // Send a simple text response
});

// Define which port our server will listen on
const port = 8081;

// Start the server and listen for incoming connections
// This is an asynchronous operation - the server starts and waits for requests
app.listen(port, () => {
    // This callback function runs once the server successfully starts
    console.log(`Server is running on port: http://localhost:${port}`);
    // You can now visit http://localhost:8081 in your browser to see the message
})

