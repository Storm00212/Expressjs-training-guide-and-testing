// Import repository functions for database operations
import * as userRepositories from '../repositories/user.repository'
// Import TypeScript types for type safety
import { NewUser, UpdateUser } from '../Types/user.type';

// Get all users - simple pass-through to repository layer
export const listUsers = async () => await userRepositories.getUsers();

// Get a specific user by ID with validation
export const getUser = async (id: number) => {
    // VALIDATION: Check if ID is a valid number
    if (isNaN(id)) {
        // Throw error for invalid ID format - controller will return 400 Bad Request
        throw new Error('Inavlid userid')
    }
    // Use helper function to check if user exists and return them
    return await ensureUserExists(id);
}

// Create a new user - delegate to repository layer
export const createUser = async (user: NewUser) => await userRepositories.createUser(user);

// Update a user by ID with validation
export const updateUser = async (id: number, user: UpdateUser) => {
    // VALIDATION: Same ID validation as getUser
    if (isNaN(id)) {
        throw new Error('Inavlid userid')
    }
    // VALIDATION: Check if user exists before updating
    await ensureUserExists(id);
    // If user exists, proceed with update
    return await userRepositories.updateUser(id, user);
}

// Delete a user by ID with validation
export const deleteUser = async (id: number) => {
    // VALIDATION: Same ID validation as above
    if (isNaN(id)) {
        throw new Error('Inavlid userid')
    }
    // VALIDATION: Check if user exists before deleting
    await ensureUserExists(id);
    // If user exists, proceed with deletion
    return await userRepositories.deleteUser(id);
}

// Helper function: Reusable validation to check if user exists
// Used by getUser, updateUser, and deleteUser to avoid code duplication
const ensureUserExists = async (id: number) => {
    const user = await userRepositories.getUserById(id);
    if (!user) {
        // Throw error if user doesn't exist - will be caught by controller
        throw new Error('User not found');
    }
    return user;  // Return user if found
}
