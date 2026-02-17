Explanation of Each Folder:

📁 config/
Contains configuration files.
db.ts → connects your app to MongoDB using Mongoose

📁 controllers/
Contains business logic of the application.
authController.ts → handles:
user registration
user login
password hashing
JWT generation

📁 middleware/
Custom middlewares used in request processing.
validationMiddleware.ts → checks validation errors from express-validator

📁 models/
Defines database schemas.
user.ts → user schema (email, password)

📁 routes/
Defines API endpoints.
authRoutes.ts → routes for:
/register
/login

📁 validators/
Contains request validation rules.
authValidator.ts → validates email and password inputs

📄 index.ts
Entry point of the application:
initializes Express.js
connects database
sets middleware
registers routes
starts server
