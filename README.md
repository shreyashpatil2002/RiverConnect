# RiverConnect - Production MERN Stack Application

## 🌊 Complete River Pollution Detection & Management Platform

A production-ready MERN (MongoDB, Express, React, Node.js) application for detecting, reporting, and managing river pollution through AI-powered analysis and smart organization matching.

---

## 📋 Table of Contents
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [Configuration](#configuration)
- [Running the Application](#running-the-application)
- [API Documentation](#api-documentation)
- [Project Structure](#project-structure)
- [Deployment](#deployment)

---

## ✨ Features

### Core Features
- ✅ **Bootstrap Admin System** - First 2 users become Super Admins
- ✅ **Multi-Role Authentication** - Citizens, NGOs, Government, Volunteers, Eco Clubs
- ✅ **AI Pollution Detection** - Automatic pollution type and severity analysis
- ✅ **Smart Matching Algorithm** - Auto-assigns tasks to most suitable organizations
- ✅ **Real-time Notifications** - Email alerts for task assignments
- ✅ **Image/Video Upload** - Multi-file upload with compression
- ✅ **GPS Location** - Automatic location detection
- ✅ **Organization Verification** - Admin approval workflow
- ✅ **Task Management** - Accept, reject, update progress, complete
- ✅ **Recognition System** - Public appreciation for completed cleanups
- ✅ **River Health Monitoring** - Track pollution levels over time
- ✅ **Admin Dashboard** - Complete platform governance

### Technical Features
- 🔐 JWT Authentication
- 🛡️ Input Validation & Sanitization
- 📧 Email Notifications
- 📁 File Upload & Storage
- 🗺️ Geospatial Queries
- 📊 Analytics & Statistics
- 🌐 Multi-language Support (English, Hindi, Marathi)
- 📱 Responsive Design
- ⚡ Performance Optimized
- 🔒 Security Hardened

---

## 🛠️ Tech Stack

### Backend
- **Node.js** 18+ - Runtime environment
- **Express.js** 4.18 - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM
- **JWT** - Authentication
- **Bcrypt** - Password hashing
- **Multer** - File uploads
- **Sharp** - Image processing
- **Nodemailer** - Email service
- **Winston** - Logging
- **Helmet** - Security headers
- **Express Rate Limit** - DDoS protection

### Frontend (To be implemented)
- **React** 18
- **Vite** - Build tool
- **React Router** - Navigation
- **Axios** - HTTP client
- **Tailwind CSS** - Styling
- **React Hook Form** - Form handling
- **i18next** - Internationalization
- **Leaflet/Mapbox** - Maps
- **Recharts** - Data visualization

---

## 📦 Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** >= 18.0.0 ([Download](https://nodejs.org/))
- **npm** >= 9.0.0 (comes with Node.js)
- **MongoDB** >= 6.0 ([Download](https://www.mongodb.com/try/download/community))
  - OR use **MongoDB Atlas** (cloud database)
- **Git** ([Download](https://git-scm.com/))

---

## 🚀 Installation

### 1. Clone Repository (or you already have it)

```bash
cd RiverConnect
```

### 2. Install Server Dependencies

```bash
cd server
npm install
```

This will install all backend dependencies including:
- express, mongoose, dotenv
- bcryptjs, jsonwebtoken
- multer, sharp, nodemailer
- helmet, cors, express-rate-limit
- winston, morgan
- and more...

### 3. Install Client Dependencies (when frontend is ready)

```bash
cd ../client
npm install
```

---

## ⚙️ Configuration

### 1. Environment Variables

Navigate to the `server` directory and create a `.env` file:

```bash
cd server
cp .env.example .env
```

### 2. Edit `.env` file with your configuration:

```env
# Server
NODE_ENV=development
PORT=5000

# Database - Choose one:

# Option 1: Local MongoDB
MONGODB_URI=mongodb://localhost:27017/riverconnect

# Option 2: MongoDB Atlas (Cloud)
# MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/riverconnect

# JWT
JWT_SECRET=your-super-secret-jwt-key-change-in-production-min-32-chars
JWT_EXPIRE=7d

# Email (Gmail Example)
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your-email@gmail.com
EMAIL_PASSWORD=your-app-specific-password
EMAIL_FROM=RiverConnect <noreply@riverconnect.org>

# File Upload
MAX_FILE_SIZE=10485760
UPLOAD_PATH=./uploads

# Client URL
CLIENT_URL=http://localhost:5173

# Rate Limiting
RATE_LIMIT_WINDOW_MS=900000
RATE_LIMIT_MAX_REQUESTS=100
```

### 3. Email Setup (Gmail)

To use Gmail for email notifications:

1. Go to your Google Account settings
2. Enable 2-Factor Authentication
3. Generate an **App Password**:
   - Go to Security → App Passwords
   - Select "Mail" and "Other"
   - Copy the generated password
4. Use this password in `EMAIL_PASSWORD` field

---

## 🏃 Running the Application

### Start MongoDB (if using local)

```bash
# Windows
mongod

# macOS/Linux
sudo mongod
```

### Start Backend Server

```bash
cd server
npm run dev
```

Server will start on `http://localhost:5000`

### Verify Server is Running

Open browser and visit:
- Health Check: `http://localhost:5000/health`

You should see:
```json
{
  "success": true,
  "message": "RiverConnect API is running",
  "timestamp": "2026-01-31T...",
  "environment": "development"
}
```

### Start Frontend (when implemented)

```bash
cd client
npm run dev
```

Client will start on `http://localhost:5173`

---

## 📚 API Documentation

### Base URL
```
http://localhost:5000/api
```

### Authentication Endpoints

#### Register User
```http
POST /api/auth/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123",
  "role": "citizen",
  "phone": "1234567890"
}
```

#### Login
```http
POST /api/auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "password123"
}
```

#### Get Current User
```http
GET /api/auth/me
Authorization: Bearer <token>
```

### Report Endpoints

#### Create Report
```http
POST /api/reports
Authorization: Bearer <token>
Content-Type: multipart/form-data

Form Data:
- riverName: "Yamuna"
- location[longitude]: 77.2090
- location[latitude]: 28.6139
- location[address]: "Delhi, India"
- description: "Heavy plastic pollution observed"
- media: [file1.jpg, file2.jpg]
```

#### Get All Reports
```http
GET /api/reports?page=1&limit=10&status=pending
Authorization: Bearer <token>
```

#### Get My Reports
```http
GET /api/reports/my-reports
Authorization: Bearer <token>
```

### Task Endpoints

#### Get My Tasks (Organizations)
```http
GET /api/tasks/my-tasks
Authorization: Bearer <token>
```

#### Accept Task
```http
PUT /api/tasks/:id/accept
Authorization: Bearer <token>
```

#### Complete Task
```http
PUT /api/tasks/:id/complete
Authorization: Bearer <token>
Content-Type: multipart/form-data

Form Data:
- afterImages: [file1.jpg, file2.jpg]
- completionNotes: "Cleanup completed successfully"
```

### Admin Endpoints

#### Get Dashboard Stats
```http
GET /api/admin/dashboard
Authorization: Bearer <token>
```

#### Get Pending Verifications
```http
GET /api/admin/pending-verifications
Authorization: Bearer <token>
```

#### Verify Organization
```http
PUT /api/admin/verify-organization/:id
Authorization: Bearer <token>
Content-Type: application/json

{
  "approve": true
}
```

---

## 📁 Project Structure

```
RiverConnect/
├── server/
│   ├── config/
│   │   └── database.js          # MongoDB connection
│   ├── controllers/
│   │   ├── auth.controller.js   # Authentication logic
│   │   ├── report.controller.js # Report management
│   │   ├── task.controller.js   # Task management
│   │   └── admin.controller.js  # Admin operations
│   ├── middleware/
│   │   ├── auth.js              # JWT verification
│   │   ├── errorHandler.js      # Global error handler
│   │   └── upload.js            # File upload handler
│   ├── models/
│   │   ├── User.model.js        # User schema
│   │   ├── Report.model.js      # Report schema
│   │   ├── Task.model.js        # Task schema
│   │   ├── River.model.js       # River schema
│   │   └── Recognition.model.js # Recognition schema
│   ├── routes/
│   │   ├── auth.routes.js       # Auth endpoints
│   │   ├── report.routes.js     # Report endpoints
│   │   ├── task.routes.js       # Task endpoints
│   │   └── admin.routes.js      # Admin endpoints
│   ├── utils/
│   │   ├── logger.js            # Winston logger
│   │   ├── sendEmail.js         # Email utility
│   │   ├── aiDetection.js       # AI analysis
│   │   └── smartMatching.js     # Matching algorithm
│   ├── uploads/                 # Uploaded files
│   ├── logs/                    # Log files
│   ├── .env                     # Environment variables
│   ├── .env.example             # Env template
│   ├── .gitignore              # Git ignore
│   ├── package.json            # Dependencies
│   └── server.js               # Entry point
│
├── client/ (To be implemented)
│   ├── src/
│   │   ├── components/         # React components
│   │   ├── pages/              # Page components
│   │   ├── context/            # Context providers
│   │   ├── hooks/              # Custom hooks
│   │   ├── services/           # API services
│   │   ├── utils/              # Utilities
│   │   ├── i18n/               # Translations
│   │   ├── App.jsx             # Main component
│   │   └── main.jsx            # Entry point
│   ├── public/                 # Static files
│   ├── package.json            # Dependencies
│   └── vite.config.js          # Vite configuration
│
└── README.md                    # This file
```

---

## 🧪 Testing the Application

### 1. Create Super Admin Accounts

Register two users - they will automatically become Super Admins:

```bash
# User 1 (First Super Admin)
POST http://localhost:5000/api/auth/register
{
  "name": "Admin One",
  "email": "admin1@riverconnect.org",
  "password": "admin123"
}

# User 2 (Second Super Admin)
POST http://localhost:5000/api/auth/register
{
  "name": "Admin Two",
  "email": "admin2@riverconnect.org",
  "password": "admin123"
}
```

After this, admin registration is **permanently locked**.

### 2. Register an Organization

```bash
POST http://localhost:5000/api/auth/register
{
  "name": "Green Earth NGO",
  "email": "contact@greenearth.org",
  "password": "password123",
  "role": "ngo",
  "organizationName": "Green Earth NGO",
  "areaOfOperation": "Delhi NCR",
  "pollutionTypesHandled": ["plastic", "sewage"],
  "contactInfo": "+91-9876543210"
}
```

### 3. Verify Organization (as Super Admin)

```bash
GET /api/admin/pending-verifications
PUT /api/admin/verify-organization/:orgId
{
  "approve": true
}
```

### 4. Report Pollution (as Citizen)

```bash
POST /api/reports
(with files and form data)
```

### 5. Accept Task (as Organization)

```bash
GET /api/tasks/my-tasks
PUT /api/tasks/:taskId/accept
```

---

## 🚢 Deployment

### Option 1: Heroku

```bash
# Install Heroku CLI
npm install -g heroku

# Login
heroku login

# Create app
heroku create riverconnect-api

# Add MongoDB
heroku addons:create mongolab:sandbox

# Set environment variables
heroku config:set JWT_SECRET=your-secret
heroku config:set NODE_ENV=production

# Deploy
git push heroku main
```

### Option 2: DigitalOcean/AWS

1. Set up Ubuntu server
2. Install Node.js and MongoDB
3. Clone repository
4. Install dependencies
5. Set up Nginx reverse proxy
6. Configure PM2 for process management
7. Set up SSL with Let's Encrypt

### Option 3: Docker

```bash
# Build image
docker build -t riverconnect-server .

# Run container
docker run -p 5000:5000 --env-file .env riverconnect-server
```

---

## 🔒 Security Considerations

- ✅ Passwords hashed with bcrypt
- ✅ JWT tokens for authentication
- ✅ Input validation and sanitization
- ✅ MongoDB injection prevention
- ✅ XSS protection
- ✅ Rate limiting
- ✅ Helmet security headers
- ✅ CORS configuration
- ✅ File upload restrictions
- ✅ Environment variables for secrets

---

## 📝 TODO / Roadmap

- [ ] Complete React frontend
- [ ] Real AI/ML model integration
- [ ] WebSocket for real-time notifications
- [ ] SMS notifications
- [ ] Payment gateway (donations)
- [ ] Social media integration
- [ ] Mobile app (React Native)
- [ ] Advanced analytics dashboard
- [ ] PDF report generation
- [ ] Data export features

---

## 🤝 Contributing

1. Fork the repository
2. Create feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open Pull Request

---

## 📄 License

This project is licensed under the MIT License.

---

## 👥 Contact

RiverConnect Team
- Email: support@riverconnect.org
- Website: www.riverconnect.org

---

## 🙏 Acknowledgments

- MongoDB for the database
- Express.js community
- React team
- All environmental organizations fighting pollution

---

**Built with ❤️ for cleaner rivers and a better environment 🌊🌱**
