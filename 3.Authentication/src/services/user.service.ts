// Import repository functions for database operations
import * as userRepositories from '../repositories/user.repository'
// Import TypeScript types for type safety
import { NewUser, UpdateUser } from '../Types/user.type';
// Import libraries for authentication
import jwt from 'jsonwebtoken';  // For creating JWT tokens
import bcrypt from "bcrypt"     // For password hashing and verification
import dotenv from 'dotenv';    // For loading environment variables

// Load environment variables (like JWT_SECRET) from .env file
dotenv.config();

// Basic CRUD operations - delegate to repository layer
export const listUsers = async () => await userRepositories.getUsers();
export const getUser = async (id: number) => await userRepositories.getUserById(id);

// User registration with password hashing
export const createUser = async (user: NewUser) => {
    // SECURITY: Hash the password before saving to database
    // Never store plain-text passwords!
    if (user.password) {
        // bcrypt.hash() creates a secure hash with salt
        // 10 = cost factor (higher = more secure but slower)
        user.password = await bcrypt.hash(user.password, 10)
        console.log(user.password);  // Shows the hashed password (safe to log)
    }
    // Save the user with hashed password to database
    return await userRepositories.createUser(user);
}

// Update user with validation - ensures user exists before updating
export const updateUser = async (id: number, user: UpdateUser) => {
    // Check if user exists first (throws error if not found)
    await ensureUserExists(id);
    // If user exists, proceed with update
    return await userRepositories.updateUser(id, user);
}

// Delete user with validation - ensures user exists before deleting
export const deleteUser = async (id: number) => {
    // Check if user exists first (throws error if not found)
    await ensureUserExists(id);
    // If user exists, proceed with deletion
    return await userRepositories.deleteUser(id);
}

// Helper function: Reusable validation to check if user exists
// Used by updateUser and deleteUser to avoid code duplication
const ensureUserExists = async (id: number) => {
    const user = await userRepositories.getUserById(id);
    if (!user) {
        // Throw error if user doesn't exist - will be caught by controller
        throw new Error('User not found');
    }
    return user;  // Return user if found
}

// User login/authentication function
export const loginUser = async (email: string, password: string) => {
    // Step 1: Find user by email address
    const user = await userRepositories.getUserByEmail(email);
    if (!user) {
        // If no user found with this email, throw error
        throw new Error('User not found');
    }

    // Step 2: Verify password matches the stored hash
    // bcrypt.compare() safely compares plain text with hashed password
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
        // If password doesn't match, throw error (don't reveal which is wrong)
        throw new Error('Invalid credentials');
    }

    // Step 3: Create JWT payload with user information
    const payload = {
        sub: user.userid,        // Subject (user ID) - standard JWT field
        first_name: user.first_name,
        last_name: user.last_name,
        exp: Math.floor(Date.now() / 1000) + (60 * 60), // Expiration: 1 hour from now
    }

    // Step 4: Generate JWT token using secret key
    const secret = process.env.JWT_SECRET as string;
    if (!secret) throw new Error('JWT secret not defined');  // Safety check
    const token = jwt.sign(payload, secret);  // Create signed token

    // Step 5: Return success response with token and user info (no password!)
    return {
        message: 'Login successful',
        token,  // JWT token for subsequent requests
        user: {  // User details (excluding sensitive password)
            userid: user.userid,
            first_name: user.first_name,
            last_name: user.last_name,
            email: user.email,
            phone_number: user.phone_number
        }
    }
}
