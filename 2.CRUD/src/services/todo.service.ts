

// Import repository functions for database operations
import * as todoRepositories from '../repositories/todo.repository'
// Import TypeScript types for type safety
import { NewTodo, UpdateTodo } from '../Types/todo.type';

// Get all todos - simple pass-through to repository layer
export const listTodos = async () => await todoRepositories.getAllTodos();

// Get a specific todo by ID with validation
export const getTodo = async (id: number) => {
    // VALIDATION: Check if ID is a valid number (not NaN, null, etc.)
    if (isNaN(id)) {
        // Throw error for invalid ID format - will be caught by controller
        throw new Error('Inavlid todoid')
    }

    // Check if todo exists in database
    const existingtodo = await todoRepositories.getTodoById(id)
    if (!existingtodo) {
        // Throw error if todo not found - controller will return 404
        throw new Error('Todo not found')
    }

    // Return the found todo
    return existingtodo;
}

// Create a new todo - delegate to repository layer
export const createTodo = async (todo: NewTodo) => await todoRepositories.createTodo(todo);

// Delete a todo by ID with validation (note: function name has typo "deletTodo")
export const deletTodo = async (id: number) => {
    // VALIDATION: Same ID validation as getTodo
    if (isNaN(id)) {
        throw new Error('Inavlid todoid')
    }

    // VALIDATION: Check if todo exists before deleting
    const existingtodo = await todoRepositories.getTodoById(id)
    if (!existingtodo) {
        throw new Error('Todo not found')
    }

    // If todo exists, proceed with deletion
    return await todoRepositories.deleteTodo(id)
}

// Update a todo by ID with validation
export const updateTodo = async (id: number, todo: UpdateTodo) => {
    // VALIDATION: Same ID validation as above
    if (isNaN(id)) {
        throw new Error('Inavlid todoid')
    }

    // VALIDATION: Check if todo exists before updating
    const existingtodo = await todoRepositories.getTodoById(id)
    if (!existingtodo) {
        throw new Error('Todo not found')
    }

    // If todo exists, proceed with update
    return await todoRepositories.updateTodo(id, todo)
}