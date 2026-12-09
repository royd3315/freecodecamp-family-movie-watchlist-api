# Family Movie Watchlist API

Express API with JWT authentication and parent/child authorization.

Run npm ci, copy .env.example to .env, and set JWT_SECRET to a random secret. Use Node.js 22 or later.

For local login testing, add a test user to data/users.json with id, name, username, role (parent or child), and passwordHash (a bcrypt hash). Start the server with npm start.

POST /api/auth/login issues a bearer token. Use that token for the /api/watchlist routes.
