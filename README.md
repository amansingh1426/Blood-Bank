# Blood Donation System

[![CI](https://github.com/amansingh1426/Blood-Bank/actions/workflows/ci.yml/badge.svg)](https://github.com/amansingh1426/Blood-Bank/actions/workflows/ci.yml) [![License: MIT](https://img.shields.io/badge/license-MIT-blue)](LICENSE)

Coordinate requests between donors and hospitals using role-specific dashboards. Use synthetic records only. All records reset on restart.

## Local setup

Use Node 22. Run `npm ci && npm run dev` at the root. In another terminal run:

```sh
cd server
npm install
cp .env.example .env
# Set JWT_SECRET in .env using a password manager (32 random bytes).
npm start
```

Register a donor at http://localhost:5173. The API listens on port 5000. Optional DEMO_PASSWORD enables local seed users. Leave it empty by default.

```mermaid
flowchart TD
    React --> Express
    Express --> JWT
    Express --> Memory[In-memory records]
```

[Verification guide](docs/verification.md)


A comprehensive blood donation management system with role-based access control, built with React frontend and Node.js/Express backend.

## Features

### For Donors
- User registration and profile management
- Blood type registration and verification
- Donation history tracking
- Blood request notifications
- Response to hospital requests

### For Hospitals
- Hospital registration with license verification
- Blood inventory management
- Create and manage blood requests
- Find and contact eligible donors
- Request fulfillment tracking

### For Administrators
- System-wide user management
- User verification and approval
- System analytics and reporting
- Blood request oversight
- Performance monitoring

## Technology Stack

### Frontend
- React 18 with TypeScript
- Tailwind CSS for styling
- React Router for navigation
- Lucide React for icons
- Context API for state management

### Backend
- Node.js with Express
- JWT authentication
- bcryptjs for password hashing
- Express Validator for input validation
- CORS enabled
- Morgan for logging

## API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login

### User Management
- `GET /api/users/profile` - Get user profile
- `PUT /api/users/profile` - Update user profile

### Blood Requests
- `GET /api/blood-requests` - Get blood requests (filtered by role)
- `POST /api/blood-requests` - Create blood request (hospitals only)
- `PUT /api/blood-requests/:id` - Update blood request
- `DELETE /api/blood-requests/:id` - Delete blood request
- `POST /api/blood-requests/:id/respond` - Respond to request (donors only)

### Admin
- `GET /api/admin/users` - Get all users
- `GET /api/admin/stats` - Get system statistics
- `PUT /api/admin/users/:id/status` - Update user status

## License and contact

[MIT](LICENSE) for original code. External models, data and media retain their own terms. [Aman Kumar Singh](https://github.com/amansingh1426) · [Report an issue](https://github.com/amansingh1426/Blood-Bank/issues)
