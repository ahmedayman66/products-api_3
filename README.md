# Lab 12 - Express & Mongoose Advanced (Validation, Relations & Error Handling)

Task Management API built with Express.js, MongoDB, Mongoose, and express-validator.

## Project Structure
- `Routers/` - Express routers (`healthRouter`, `userRouter`, `taskRouter`)
- `controllers/` - Route controllers (`healthController`, `userController`, `taskController`)
- `middlewares/` - Custom middlewares (`logger`, `notFoundHandler`, `errorHandler`)
- `validators/` - Input & parameter validators (`userValidators`, `taskValidators`, `validateObjectId`, `validationResult`)
- `models/` - Mongoose models (`User`, `Task`)
- `util/` - Database connection (`db.js`), HTTP Error utility (`HttpError.js`)
- `app.js` - Express app setup and middleware configuration
- `server.js` - Server entry point

## Scripts
- `npm start` - Run server
- `npm run dev` - Run server with nodemon

## API Endpoints

### Health Check
- `GET /api/health` - Check server and database status

### Users API (`/api/users`)
- `GET /api/users` - Get all users
- `GET /api/users/:id` - Get user by ID (with ID validation)
- `POST /api/users` - Create a new user (with body validation)
- `PUT /api/users/:id` - Update user by ID (with body and ID validation)
- `DELETE /api/users/:id` - Delete user by ID (with ID validation)

### Tasks API (`/api/tasks`)
- `GET /api/tasks` - Get all tasks (with populated `assignedTo` & `collaborators`)
- `GET /api/tasks/:id` - Get task by ID (with populated `assignedTo` & `collaborators`)
- `POST /api/tasks` - Create a new task (with body validation & references)
- `PUT /api/tasks/:id` - Update task by ID (with body validation & references)
- `DELETE /api/tasks/:id` - Delete task by ID (with ID validation)

## Features & Upgrades in Day 4
1. **Mongoose Validations**: Strict schema validations with custom error messages.
2. **express-validator Validations**: Request body and parameter level validations before reaching controllers.
3. **Relationships**: Linking Tasks with Users using `ObjectId` and `ref: 'User'` (`assignedTo` and `collaborators`), automatically populated on retrieval.
4. **Enhanced Global Error Handling**: Centralized handler converting `ValidationError`, `E11000 Duplicate Key`, `CastError`, and custom `HttpError` into structured JSON responses.
