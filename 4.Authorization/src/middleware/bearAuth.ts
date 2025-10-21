// Import libraries for JWT handling and environment variables
import jwt from 'jsonwebtoken';  // For verifying JWT tokens
import dotenv from 'dotenv';     // For loading environment variables
import { Request, Response, NextFunction } from 'express';  // Express types

// Load environment variables (like JWT_SECRET) from .env file
dotenv.config();

// Middleware function: Acts like a security guard that checks if user is logged in
// This function runs before your route handlers to verify authentication
export const isAuthenticated = (req: Request, res: Response, next: NextFunction) => {
    // Step 1: Get the Authorization header from the HTTP request
    // This header contains the JWT token sent by the client
    const authHeader = req.headers.authorization;

    // Step 2: Check if Authorization header exists and follows "Bearer <token>" format
    // Example: "Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
        // If header is missing or malformed, return 401 Unauthorized
        res.status(401).json({ message: 'Unauthorized' });
        return;  // Stop execution - don't continue to next middleware
    }

    // Step 3: Extract the JWT token from the header
    // Split "Bearer <token>" and take the second part (the token)
    // Example token shown in comment above (very long string)
    const token = authHeader?.split(' ')[1];

    // Step 4: Double-check that we actually got a token
    if (!token) {
        res.status(401).json({ message: 'Unauthorized' });
        return;
    }

    // Step 5: Verify the JWT token is valid and not expired
    try {
        // jwt.verify() checks the token signature and expiration
        // Uses JWT_SECRET from environment variables to verify signature
        const decode = jwt.verify(token, process.env.JWT_SECRET as string);

        // Step 6: Attach decoded user information to the request object
        // This makes user data available in route handlers via req.user
        // Type assertion needed because Express Request type doesn't have user property by default
        (req as any).user = decode;

        // Step 7: Call next() to continue to the next middleware or route handler
        // This allows the request to proceed if authentication is successful
        next();

    } catch (error) {
        // Step 8: If token verification fails (invalid, expired, tampered)
        // Return 401 Unauthorized - client needs to login again
        res.status(401).json({ message: 'Unauthorized' });
    }
}