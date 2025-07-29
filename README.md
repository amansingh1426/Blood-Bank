# Blood Donation System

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

## Getting Started

### Prerequisites
- Node.js 16+ 
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd blood-donation-system
   ```

2. **Install frontend dependencies**
   ```bash
   npm install
   ```

3. **Install backend dependencies**
   ```bash
   cd server
   npm install
   cd ..
   ```

4. **Start the development servers**

   **Backend (Terminal 1):**
   ```bash
   cd server
   npm run dev
   ```

   **Frontend (Terminal 2):**
   ```bash
   npm run dev
   ```

5. **Access the application**
   - Frontend: http://localhost:5173
   - Backend API: http://localhost:5000

## Demo Accounts

For testing purposes, the following demo accounts are available:

- **Donor**: donor@demo.com / password
- **Hospital**: hospital@demo.com / password  
- **Admin**: admin@demo.com / password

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

## Security Features

- JWT-based authentication
- Role-based access control
- Password hashing with bcrypt
- Input validation and sanitization
- CORS protection
- Request rate limiting ready
- SQL injection prevention (when using databases)

## Database

Currently uses in-memory storage for demonstration. In production, integrate with:
- MongoDB with Mongoose
- PostgreSQL with Sequelize
- MySQL with Sequelize

## Environment Variables

Create a `.env` file in the server directory:

```env
PORT=5000
JWT_SECRET=your_jwt_secret_key_here
NODE_ENV=development
```

## Development

### Frontend Development
- Uses Vite for fast development and building
- Hot module replacement enabled
- TypeScript for type safety
- Tailwind CSS for utility-first styling

### Backend Development
- Nodemon for auto-restart during development
- Express.js for RESTful API
- Comprehensive error handling
- Request logging with Morgan

## Production Deployment

### Frontend
```bash
npm run build
```

### Backend
```bash
cd server
npm start
```

### Environment Setup
- Set NODE_ENV=production
- Use strong JWT secrets
- Configure proper CORS origins
- Set up database connections
- Enable HTTPS
- Configure reverse proxy (nginx)

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Support

For support and questions, please open an issue in the repository or contact the development team.