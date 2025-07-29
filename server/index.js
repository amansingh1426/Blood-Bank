const express = require('express');
const cors = require('cors');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { body, validationResult } = require('express-validator');
const morgan = require('morgan');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;
const JWT_SECRET = process.env.JWT_SECRET || 'blood_donation_secret_key_2024';

// Middleware
app.use(cors());
app.use(express.json());
app.use(morgan('combined'));

// In-memory storage (in production, use MongoDB/PostgreSQL)
let users = [
  {
    id: '1',
    name: 'Demo Donor',
    email: 'donor@demo.com',
    password: '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', // password
    role: 'donor',
    bloodType: 'O+',
    phone: '+1234567890',
    location: 'New York',
    createdAt: new Date().toISOString()
  },
  {
    id: '2',
    name: 'Demo Hospital Admin',
    email: 'hospital@demo.com',
    password: '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', // password
    role: 'hospital',
    hospitalName: 'City General Hospital',
    licenseNumber: 'HOS001',
    phone: '+1234567891',
    location: 'New York',
    createdAt: new Date().toISOString()
  },
  {
    id: '3',
    name: 'System Administrator',
    email: 'admin@demo.com',
    password: '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', // password
    role: 'admin',
    phone: '+1234567892',
    location: 'New York',
    createdAt: new Date().toISOString()
  }
];

let bloodRequests = [
  {
    id: '1',
    hospitalId: '2',
    hospitalName: 'City General Hospital',
    bloodType: 'O-',
    units: 3,
    urgency: 'critical',
    patientDetails: 'Emergency surgery patient',
    dateNeeded: '2024-01-20',
    status: 'active',
    createdAt: '2024-01-18',
    responses: []
  },
  {
    id: '2',
    hospitalId: '2',
    hospitalName: 'City General Hospital',
    bloodType: 'A+',
    units: 2,
    urgency: 'high',
    patientDetails: 'Cancer treatment patient',
    dateNeeded: '2024-01-25',
    status: 'active',
    createdAt: '2024-01-17',
    responses: []
  }
];

let donations = [
  {
    id: '1',
    donorId: '1',
    hospitalId: '2',
    bloodType: 'O+',
    units: 1,
    date: '2023-12-15',
    status: 'completed',
    location: 'City General Hospital'
  }
];

// Authentication middleware
const authenticateToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    return res.status(401).json({ error: 'Access token required' });
  }

  jwt.verify(token, JWT_SECRET, (err, user) => {
    if (err) {
      return res.status(403).json({ error: 'Invalid or expired token' });
    }
    req.user = user;
    next();
  });
};

// Role-based authorization middleware
const authorize = (roles) => {
  return (req, res, next) => {
    if (!roles.includes(req.user.role)) {
      return res.status(403).json({ error: 'Insufficient permissions' });
    }
    next();
  };
};

// Input validation middleware
const validateInput = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      error: 'Validation failed',
      details: errors.array()
    });
  }
  next();
};

// Routes

// Health check
app.get('/api/health', (req, res) => {
  res.json({ 
    status: 'OK', 
    message: 'Blood Donation API is running',
    timestamp: new Date().toISOString()
  });
});

// Authentication Routes
app.post('/api/auth/register', [
  body('name').trim().isLength({ min: 2, max: 100 }).withMessage('Name must be 2-100 characters'),
  body('email').isEmail().normalizeEmail().withMessage('Valid email required'),
  body('password').isLength({ min: 6 }).withMessage('Password must be at least 6 characters'),
  body('phone').isMobilePhone().withMessage('Valid phone number required'),
  body('location').trim().isLength({ min: 2, max: 100 }).withMessage('Location required'),
  body('role').isIn(['donor', 'hospital']).withMessage('Role must be donor or hospital'),
  body('bloodType').optional().isIn(['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-']).withMessage('Invalid blood type'),
  body('hospitalName').optional().trim().isLength({ min: 2, max: 200 }).withMessage('Hospital name required for hospital role'),
  body('licenseNumber').optional().trim().isLength({ min: 1, max: 50 }).withMessage('License number required for hospital role')
], validateInput, async (req, res) => {
  try {
    const { name, email, password, phone, location, role, bloodType, hospitalName, licenseNumber } = req.body;

    // Check if user already exists
    const existingUser = users.find(u => u.email === email);
    if (existingUser) {
      return res.status(400).json({ error: 'User with this email already exists' });
    }

    // Role-specific validation
    if (role === 'donor' && !bloodType) {
      return res.status(400).json({ error: 'Blood type is required for donors' });
    }

    if (role === 'hospital' && (!hospitalName || !licenseNumber)) {
      return res.status(400).json({ error: 'Hospital name and license number are required for hospitals' });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create user
    const newUser = {
      id: Date.now().toString(),
      name,
      email,
      password: hashedPassword,
      phone,
      location,
      role,
      ...(role === 'donor' && { bloodType }),
      ...(role === 'hospital' && { hospitalName, licenseNumber }),
      createdAt: new Date().toISOString()
    };

    users.push(newUser);

    // Generate token
    const token = jwt.sign(
      { 
        id: newUser.id, 
        email: newUser.email, 
        role: newUser.role 
      },
      JWT_SECRET,
      { expiresIn: '24h' }
    );

    // Return user without password
    const { password: _, ...userWithoutPassword } = newUser;
    
    res.status(201).json({
      message: 'User registered successfully',
      user: userWithoutPassword,
      token
    });
  } catch (error) {
    console.error('Registration error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

app.post('/api/auth/login', [
  body('email').isEmail().normalizeEmail().withMessage('Valid email required'),
  body('password').notEmpty().withMessage('Password required')
], validateInput, async (req, res) => {
  try {
    const { email, password } = req.body;

    // Find user
    const user = users.find(u => u.email === email);
    if (!user) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    // Verify password
    const isValidPassword = await bcrypt.compare(password, user.password);
    if (!isValidPassword) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    // Generate token
    const token = jwt.sign(
      { 
        id: user.id, 
        email: user.email, 
        role: user.role 
      },
      JWT_SECRET,
      { expiresIn: '24h' }
    );

    // Return user without password
    const { password: _, ...userWithoutPassword } = user;
    
    res.json({
      message: 'Login successful',
      user: userWithoutPassword,
      token
    });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// User Routes
app.get('/api/users/profile', authenticateToken, (req, res) => {
  const user = users.find(u => u.id === req.user.id);
  if (!user) {
    return res.status(404).json({ error: 'User not found' });
  }

  const { password: _, ...userWithoutPassword } = user;
  res.json(userWithoutPassword);
});

app.put('/api/users/profile', authenticateToken, [
  body('name').optional().trim().isLength({ min: 2, max: 100 }).withMessage('Name must be 2-100 characters'),
  body('phone').optional().isMobilePhone().withMessage('Valid phone number required'),
  body('location').optional().trim().isLength({ min: 2, max: 100 }).withMessage('Location required'),
  body('bloodType').optional().isIn(['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-']).withMessage('Invalid blood type')
], validateInput, (req, res) => {
  const userIndex = users.findIndex(u => u.id === req.user.id);
  if (userIndex === -1) {
    return res.status(404).json({ error: 'User not found' });
  }

  const allowedUpdates = ['name', 'phone', 'location', 'bloodType'];
  const updates = {};
  
  allowedUpdates.forEach(field => {
    if (req.body[field] !== undefined) {
      updates[field] = req.body[field];
    }
  });

  users[userIndex] = { ...users[userIndex], ...updates };
  const { password: _, ...userWithoutPassword } = users[userIndex];
  
  res.json({
    message: 'Profile updated successfully',
    user: userWithoutPassword
  });
});

// Blood Request Routes
app.get('/api/blood-requests', authenticateToken, (req, res) => {
  let filteredRequests = bloodRequests;

  // Filter based on user role
  if (req.user.role === 'hospital') {
    filteredRequests = bloodRequests.filter(request => request.hospitalId === req.user.id);
  } else if (req.user.role === 'donor') {
    const user = users.find(u => u.id === req.user.id);
    if (user && user.bloodType) {
      filteredRequests = bloodRequests.filter(request => 
        request.bloodType === user.bloodType && request.status === 'active'
      );
    }
  }

  res.json(filteredRequests);
});

app.post('/api/blood-requests', authenticateToken, authorize(['hospital']), [
  body('bloodType').isIn(['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-']).withMessage('Invalid blood type'),
  body('units').isInt({ min: 1, max: 10 }).withMessage('Units must be between 1 and 10'),
  body('urgency').isIn(['low', 'medium', 'high', 'critical']).withMessage('Invalid urgency level'),
  body('patientDetails').trim().isLength({ min: 10, max: 500 }).withMessage('Patient details must be 10-500 characters'),
  body('dateNeeded').isISO8601().withMessage('Valid date required')
], validateInput, (req, res) => {
  const { bloodType, units, urgency, patientDetails, dateNeeded } = req.body;
  
  const hospital = users.find(u => u.id === req.user.id);
  if (!hospital) {
    return res.status(404).json({ error: 'Hospital not found' });
  }

  const newRequest = {
    id: Date.now().toString(),
    hospitalId: req.user.id,
    hospitalName: hospital.hospitalName || hospital.name,
    bloodType,
    units: parseInt(units),
    urgency,
    patientDetails,
    dateNeeded,
    status: 'active',
    createdAt: new Date().toISOString(),
    responses: []
  };

  bloodRequests.push(newRequest);
  
  res.status(201).json({
    message: 'Blood request created successfully',
    request: newRequest
  });
});

app.put('/api/blood-requests/:id', authenticateToken, authorize(['hospital']), [
  body('bloodType').optional().isIn(['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-']).withMessage('Invalid blood type'),
  body('units').optional().isInt({ min: 1, max: 10 }).withMessage('Units must be between 1 and 10'),
  body('urgency').optional().isIn(['low', 'medium', 'high', 'critical']).withMessage('Invalid urgency level'),
  body('patientDetails').optional().trim().isLength({ min: 10, max: 500 }).withMessage('Patient details must be 10-500 characters'),
  body('dateNeeded').optional().isISO8601().withMessage('Valid date required'),
  body('status').optional().isIn(['active', 'fulfilled', 'cancelled']).withMessage('Invalid status')
], validateInput, (req, res) => {
  const requestIndex = bloodRequests.findIndex(r => r.id === req.params.id && r.hospitalId === req.user.id);
  
  if (requestIndex === -1) {
    return res.status(404).json({ error: 'Blood request not found or access denied' });
  }

  const allowedUpdates = ['bloodType', 'units', 'urgency', 'patientDetails', 'dateNeeded', 'status'];
  const updates = {};
  
  allowedUpdates.forEach(field => {
    if (req.body[field] !== undefined) {
      updates[field] = req.body[field];
    }
  });

  if (updates.units) {
    updates.units = parseInt(updates.units);
  }

  bloodRequests[requestIndex] = { ...bloodRequests[requestIndex], ...updates };
  
  res.json({
    message: 'Blood request updated successfully',
    request: bloodRequests[requestIndex]
  });
});

app.delete('/api/blood-requests/:id', authenticateToken, authorize(['hospital']), (req, res) => {
  const requestIndex = bloodRequests.findIndex(r => r.id === req.params.id && r.hospitalId === req.user.id);
  
  if (requestIndex === -1) {
    return res.status(404).json({ error: 'Blood request not found or access denied' });
  }

  bloodRequests.splice(requestIndex, 1);
  
  res.json({ message: 'Blood request deleted successfully' });
});

// Donor Response Routes
app.post('/api/blood-requests/:id/respond', authenticateToken, authorize(['donor']), [
  body('response').isIn(['interested', 'available']).withMessage('Invalid response type'),
  body('message').optional().trim().isLength({ max: 200 }).withMessage('Message must be less than 200 characters')
], validateInput, (req, res) => {
  const requestIndex = bloodRequests.findIndex(r => r.id === req.params.id);
  
  if (requestIndex === -1) {
    return res.status(404).json({ error: 'Blood request not found' });
  }

  const request = bloodRequests[requestIndex];
  const donor = users.find(u => u.id === req.user.id);
  
  if (!donor) {
    return res.status(404).json({ error: 'Donor not found' });
  }

  // Check if donor's blood type matches
  if (donor.bloodType !== request.bloodType) {
    return res.status(400).json({ error: 'Blood type mismatch' });
  }

  // Check if donor already responded
  const existingResponse = request.responses.find(r => r.donorId === req.user.id);
  if (existingResponse) {
    return res.status(400).json({ error: 'You have already responded to this request' });
  }

  const donorResponse = {
    donorId: req.user.id,
    donorName: donor.name,
    donorPhone: donor.phone,
    donorLocation: donor.location,
    response: req.body.response,
    message: req.body.message || '',
    respondedAt: new Date().toISOString()
  };

  bloodRequests[requestIndex].responses.push(donorResponse);
  
  res.json({
    message: 'Response submitted successfully',
    response: donorResponse
  });
});

// Admin Routes
app.get('/api/admin/users', authenticateToken, authorize(['admin']), (req, res) => {
  const usersWithoutPasswords = users.map(({ password: _, ...user }) => user);
  res.json(usersWithoutPasswords);
});

app.get('/api/admin/stats', authenticateToken, authorize(['admin']), (req, res) => {
  const stats = {
    totalUsers: users.length,
    totalDonors: users.filter(u => u.role === 'donor').length,
    totalHospitals: users.filter(u => u.role === 'hospital').length,
    totalRequests: bloodRequests.length,
    activeRequests: bloodRequests.filter(r => r.status === 'active').length,
    criticalRequests: bloodRequests.filter(r => r.urgency === 'critical' && r.status === 'active').length,
    totalDonations: donations.length,
    recentRegistrations: users.slice(-5).map(({ password: _, ...user }) => user)
  };
  
  res.json(stats);
});

app.put('/api/admin/users/:id/status', authenticateToken, authorize(['admin']), [
  body('status').isIn(['active', 'suspended', 'pending']).withMessage('Invalid status')
], validateInput, (req, res) => {
  const userIndex = users.findIndex(u => u.id === req.params.id);
  
  if (userIndex === -1) {
    return res.status(404).json({ error: 'User not found' });
  }

  users[userIndex].status = req.body.status;
  const { password: _, ...userWithoutPassword } = users[userIndex];
  
  res.json({
    message: 'User status updated successfully',
    user: userWithoutPassword
  });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error('Error:', err);
  res.status(500).json({ 
    error: 'Internal server error',
    message: process.env.NODE_ENV === 'development' ? err.message : 'Something went wrong'
  });
});

// Handle 404
app.use('*', (req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

// Start server
app.listen(PORT, () => {
  console.log(`Blood Donation API Server running on port ${PORT}`);
  console.log(`Health check: http://localhost:${PORT}/api/health`);
  console.log('Demo accounts:');
  console.log('- Donor: donor@demo.com / password');
  console.log('- Hospital: hospital@demo.com / password');
  console.log('- Admin: admin@demo.com / password');
});

module.exports = app;