# Lab Task - Requirements (Day 4)

## Tasks:
1. Add Mongoose schema validation.
2. Add Express-validator validation on routes.
3. Link tasks with users (`assignedTo`, `collaborators`).
4. Upgrade global error handling.
5. Populate user relationships in task queries.
6. Test using Postman.

## Models Schema:

### User (`models/User.js`):
- `name`: String (required, 3-30 chars, trim)
- `email`: String (required, unique, regex format, trim, lowercase)
- `password`: String (required, min 8 chars)
- `role`: String (enum: `['user', 'admin']`, default: "user")
- `timestamps`: true

### Task (`models/Task.js`):
- `title`: String (required, unique, trim)
- `description`: String (trim)
- `status`: String (enum: `['created', 'in progress', 'done']`, default: "created")
- `priority`: Number (min: 1, max: 10, default: 1)
- `dueDate`: Date
- `assignedTo`: ObjectId (ref: 'User', user responsible for task)
- `collaborators`: Array of ObjectId (ref: 'User', users to help in task)
- `timestamps`: true

## Validations:
- **Mongoose Validation**: Schema-level constraints, custom messages, min/max, enums, regex.
- **Express-validator**: Middleware validation on request body and params.
- **Global Error Handling**: Handles Mongoose `ValidationError`, `CastError`, duplicate key `E11000`, custom `HttpError`, and generic server errors.
