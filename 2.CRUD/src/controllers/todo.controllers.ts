
// Import Express types for request and response objects
import { Request, Response } from 'express';
// Import our todo service functions (business logic layer)
import * as todoServices from '../services/todo.service'
// Import database connection function
import { getPool } from '../db/config'

// ⚠️  BAD PRACTICE EXAMPLE - Controller doing everything (database queries, business logic)
// This is shown as an example of what NOT to do in real applications
export const getAllTodosController = async (req: Request, res: Response) => {
    try {
        // Directly accessing database in controller - BAD! Should be in service/repository layer
        const pool = await getPool();
        const result = await pool.request().query('SELECT * FROM Todos');
        // Sending raw database response - no processing or validation
        res.status(200).json(result.recordset);
    } catch (error) {
        // Generic error handling - not very helpful for debugging
        res.status(500).json({ error: 'Internal Server Error' });
    }
}

// ⚠️  BAD PRACTICE EXAMPLE - Another controller doing database work directly
export const AddTodoController = async (req: Request, res: Response) => {
    // Extract data from request body (what the client sent)
    const { todo_name, description, due_date, user_id } = req.body;
    try {
        // Again, direct database access in controller - BAD practice!
        const pool = await getPool();
        await pool
            .request()
            // Using parameterized queries to prevent SQL injection attacks
            .input('todo_name', todo_name)
            .input('description', description)
            .input('due_date', due_date)
            .input('user_id', user_id)
            .query('INSERT INTO Todos (todo_name, description, due_date, user_id) VALUES (@todo_name, @description, @due_date, @user_id)');
        // HTTP 201 = Created - standard response for successful creation
        res.status(201).json({ message: 'Todo created successfully' });
    } catch (error) {
        res.status(500).json({ error: 'Internal Server Error' });
    }
}

// ✅ GOOD PRACTICE - Clean controller that delegates to service layer
// Get all todos - delegates business logic to service layer
export const getTodos = async (req: Request, res: Response) => {
    try {
        // Call service layer function - controller focuses only on HTTP concerns
        const todos = await todoServices.listTodos();
        // HTTP 200 = OK - standard success response
        res.status(200).json(todos);
    } catch (error: any) {
        // HTTP 500 = Internal Server Error - something went wrong on our side
        res.status(500).json({ error: error.message });
    }
}

// Get a specific todo by ID from URL parameter
export const getTodoById = async (req: Request, res: Response) => {
    // Extract ID from URL (e.g., /todos/123 → id = 123)
    const id = parseInt(req.params.id)
    try {
        // Ask service layer to find the todo
        const todo = await todoServices.getTodo(id)
        res.status(200).json(todo)
    } catch (error: any) {
        // Handle different types of errors with appropriate HTTP status codes
        if (error.message === 'Inavlid todoid') {
            // HTTP 400 = Bad Request - client sent invalid data
            res.status(400).json({ message: 'Inavlid todoid' })
        } else if (error.message == 'Todo not found') {
            // HTTP 404 = Not Found - resource doesn't exist
            res.status(404).json({ message: 'Todo not found' })
        } else {
            // HTTP 500 = Internal Server Error - unexpected server error
            res.status(500).json({ error: 'Internal server error' })
        }
    }
}

// Create a new todo - receives data from client and creates new record
export const createTodo = async (req: Request, res: Response) => {
    // req.body contains the JSON data sent by the client
    const todo = req.body;
    try {
        // Delegate creation logic to service layer
        const result = await todoServices.createTodo(todo);
        // HTTP 201 = Created - resource was successfully created
        res.status(201).json(result);
    } catch (error: any) {
        res.status(500).json({ error: error.message });
    }
}

// Update an existing todo by ID
export const updateTodo = async (req: Request, res: Response) => {
    // Get ID from URL parameter and convert to number
    const id = parseInt(req.params.id);
    // Get update data from request body
    const todo = req.body
    try {
        // Service layer handles validation and update logic
        const result = await todoServices.updateTodo(id, todo)
        res.status(200).json(result)
    } catch (error: any) {
        // Same error handling pattern as getTodoById
        if (error.message === 'Inavlid todoid') {
            res.status(400).json({ message: 'Inavlid todoid' })
        } else if (error.message == 'Todo not found') {
            res.status(404).json({ message: 'Todo not found' })
        } else {
            res.status(500).json({ error: 'Internal server error' })
        }
    }
}

// Delete a todo by ID
export const deleteTodo = async (req: Request, res: Response) => {
    const id = parseInt(req.params.id);
    try {
        // Service layer handles deletion logic and validation
        const result = await todoServices.deletTodo(id)
        // HTTP 204 = No Content - successful deletion, no response body needed
        res.status(204).json(result)
    } catch (error: any) {
        // Same error handling pattern
        if (error.message === 'Inavlid todoid') {
            res.status(400).json({ message: 'Inavlid todoid' })
        } else if (error.message == 'Todo not found') {
            res.status(404).json({ message: 'Todo not found' })
        } else {
            res.status(500).json({ error: 'Internal server error' })
        }
    }
}