
// Import Express types for handling HTTP requests and responses
import { Request, Response } from 'express';
// Import user service functions (business logic layer)
import * as userServices from '../services/user.service'

// Get all users - returns a list of all users in the system
export const getAllUsers = async (req: Request, res: Response) => {
    try {
        // Call service layer to get all users from database
        const users = await userServices.listUsers();
        // HTTP 200 = OK - successful request
        res.status(200).json(users);
    } catch (error: any) {
        // HTTP 500 = Internal Server Error - something went wrong on our side
        res.status(500).json({ error: error.message });
    }
}

// Get a specific user by their ID number
export const getUserById = async (req: Request, res: Response) => {
    // Extract user ID from URL parameter (e.g., /users/123 → id = 123)
    const id = parseInt(req.params.id);
    try {
        // Ask service layer to find the user by ID
        const user = await userServices.getUser(id);
        res.status(200).json(user);
    } catch (error: any) {
        // Handle different types of errors with appropriate HTTP status codes
        if (error.message === 'Inavlid userid') {
            // HTTP 400 = Bad Request - client sent invalid data (wrong ID format)
            res.status(400).json({ message: 'Inavlid userid' })
        } else if (error.message == 'User not found') {
            // HTTP 404 = Not Found - user with this ID doesn't exist
            res.status(404).json({ message: 'User not found' })
        } else {
            // HTTP 500 = Internal Server Error - unexpected error
            res.status(500).json({ error: error.message });
        }
    }
}

// Create a new user account
export const createUser = async (req: Request, res: Response) => {
    // req.body contains the JSON data sent by the client (user details)
    const user = req.body;
    try {
        // Delegate user creation to service layer (handles validation, etc.)
        const result = await userServices.createUser(user);
        // HTTP 201 = Created - new resource was successfully created
        res.status(201).json(result);
    } catch (error: any) {
        res.status(500).json({ error: error.message });
    }
}

// Update an existing user's information
export const updateUser = async (req: Request, res: Response) => {
    // Get user ID from URL parameter
    const id = parseInt(req.params.id);

    try {
        // Get update data from request body (what fields to change)
        const user = req.body;
        // Service layer handles finding user and updating them
        const result = await userServices.updateUser(id, user);
        res.status(200).json(result);
    } catch (error: any) {
        // Same error handling pattern as getUserById
        if (error.message === 'Inavlid userid') {
            res.status(400).json({ message: 'Inavlid userid' })
        } else if (error.message == 'User not found') {
            res.status(404).json({ message: 'User not found' })
        } else {
            res.status(500).json({ error: error.message });
        }
    }
}

// Delete a user account by ID
export const deleteUser = async (req: Request, res: Response) => {
    // Extract user ID from URL parameter
    const id = parseInt(req.params.id);

    try {
        // Service layer handles finding and deleting the user
        const result = await userServices.deleteUser(id);
        // Note: Should probably return 204 (No Content) for deletions, but using 200 for consistency
        res.status(200).json(result);
    } catch (error: any) {
        // Same error handling pattern
        if (error.message === 'Inavlid userid') {
            res.status(400).json({ message: 'Inavlid userid' })
        } else if (error.message == 'User not found') {
            res.status(404).json({ message: 'User not found' })
        } else {
            res.status(500).json({ error: error.message });
        }
    }
}
