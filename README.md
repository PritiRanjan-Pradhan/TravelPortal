# Travel Portal - Complete Flight Booking System

A modern, fully responsive travel booking portal built with **Node.js**, **React**, **Bootstrap**, and **PostgreSQL**. This system provides a seamless flight booking experience with search, selection, add-ons, payment, and confirmation features.

## 📋 Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [Configuration](#configuration)
- [Running the Application](#running-the-application)
- [Database Setup](#database-setup)
- [API Endpoints](#api-endpoints)
- [Frontend Routes](#frontend-routes)
- [Docker Deployment](#docker-deployment)
- [Development](#development)
- [Project Walkthrough](#project-walkthrough)
- [Future Enhancements](#future-enhancements)
- [Troubleshooting](#troubleshooting)
- [License](#license)

## ✨ Features

### Flight Booking Module
- **Flight Search**: Search flights by departure/arrival airports and date
- **Flight Details**: View comprehensive flight information, duration, and pricing
- **Passenger Information**: Add multiple passenger details
- **Add-On Services**:
  - Extra Baggage
  - Seat Selection
  - Meal Packages
  - Travel Insurance
- **Secure Payment**: Mock payment gateway integration with multiple payment methods
  - Credit/Debit Card
  - UPI
  - Net Banking
- **Booking Confirmation**: Email confirmation with booking reference
- **Responsive Design**: Fully responsive on all devices (mobile, tablet, desktop)

### User Management
- User registration and login
- JWT-based authentication
- Secure password hashing with bcryptjs
- User profile management

### Admin Features (Extensible)
- Flight management (add/edit flights)
- Custom markup and service fees
- Theme customization
- Dashboard for analytics

### Payment & Email
- Mock payment gateway integration
- Email notifications for booking confirmations
- Transaction tracking

## 🛠️ Tech Stack

### Backend
- **Runtime**: Node.js 18+
- **Framework**: Express.js 4.x
- **Database**: PostgreSQL 15
- **Authentication**: JWT (jsonwebtoken)
- **Validation**: express-validator
- **Email**: Nodemailer
- **Security**: Helmet, CORS, bcryptjs
- **ORM/Query Builder**: pg (node-postgres)

### Frontend
- **Library**: React 18
- **Styling**: Bootstrap 5 with CSS custom properties
- **HTTP Client**: Axios
- **Routing**: React Router v6
- **State Management**: React Context API
- **Icons**: Bootstrap Icons

### DevOps
- **Containerization**: Docker & Docker Compose
- **Database**: PostgreSQL 15 Alpine
- **Web Server**: Nginx (for production builds)

## 📁 Project Structure

```
TravelPortal/
├── backend/
│   ├── src/
│   │   ├── config/
│   │   │   └── database.js
│   │   ├── constants/
│   │   │   └── enums.js
│   │   ├── controllers/
│   │   │   ├── flightController.js
│   │   │   ├── bookingController.js
│   │   │   ├── userController.js
│   │   │   └── paymentController.js
│   │   ├── middlewares/
│   │   │   ├── auth.js
│   │   │   └── errorHandler.js
│   │   ├── models/
│   │   │   ├── Flight.js
│   │   │   ├── Booking.js
│   │   │   ├── User.js
│   │   │   └── Payment.js
│   │   ├── routes/
│   │   │   ├── flightRoutes.js
│   │   │   ├── bookingRoutes.js
│   │   │   ├── userRoutes.js
│   │   │   └── paymentRoutes.js
│   │   ├── services/
│   │   │   └── emailService.js
│   │   ├── utils/
│   │   │   ├── ApiError.js
│   │   │   ├── ApiResponse.js
│   │   │   └── jwt.js
│   │   ├── app.js
│   │   └── index.js
│   ├── migrations/
│   │   ├── migrate.js
│   │   └── seed.js
│   ├── .env.example
│   ├── .gitignore
│   ├── Dockerfile
│   ├── package.json
│   └── README.md
├── frontend/
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navigation.js
│   │   │   ├── Footer.js
│   │   │   ├── FlightCard.js
│   │   │   └── AddOnCard.js
│   │   ├── pages/
│   │   │   ├── HomePage.js
│   │   │   ├── SearchPage.js
│   │   │   ├── FlightDetailPage.js
│   │   │   ├── AddOnsPage.js
│   │   │   ├── ContactPage.js
│   │   │   ├── PaymentPage.js
│   │   │   ├── ConfirmationPage.js
│   │   │   ├── LoginPage.js
│   │   │   ├── RegisterPage.js
│   │   │   └── BookingPage.js
│   │   ├── services/
│   │   │   ├── api.js
│   │   │   └── flightService.js
│   │   ├── context/
│   │   │   ├── AuthContext.js
│   │   │   └── BookingContext.js
│   │   ├── hooks/
│   │   ├── utils/
│   │   │   └── helpers.js
│   │   ├── styles/
│   │   │   ├── index.css
│   │   │   ├── App.css
│   │   │   ├── Navigation.css
│   │   │   └── Footer.css
│   │   ├── App.js
│   │   └── index.js
│   ├── .gitignore
│   ├── Dockerfile
│   ├── nginx.conf
│   ├── package.json
│   └── README.md
├── docker-compose.yml
├── .dockerignore
├── .env.example
└── README.md
```

## 📦 Prerequisites

- **Node.js**: v18.0.0 or higher
- **npm**: v8.0.0 or higher
- **PostgreSQL**: v12.0 or higher (if running locally)
- **Docker & Docker Compose**: Latest version (if using Docker)
- **Git**: For version control

## 🚀 Installation

### Option 1: Local Installation (Without Docker)

#### 1. Clone the Repository
```bash
git clone <repository-url>
cd TravelPortal
```

#### 2. Setup Backend

```bash
cd backend

# Install dependencies
npm install

# Create environment file
cp .env.example .env

# Update .env with your configuration
nano .env  # or use your preferred editor
```

**Key environment variables to update:**
- `DB_HOST`: localhost (for local PostgreSQL)
- `DB_USER`: Your PostgreSQL username
- `DB_PASSWORD`: Your PostgreSQL password
- `JWT_SECRET`: Strong secret key
- `EMAIL_USER` & `EMAIL_PASSWORD`: Gmail app-specific password

#### 3. Setup Frontend

```bash
cd ../frontend

# Install dependencies
npm install

# Create environment file (optional)
echo "REACT_APP_API_URL=http://localhost:5000/api" > .env
```

#### 4. Setup Database

```bash
cd ../backend

# Run migrations
npm run migrate

# Seed sample data (optional)
npm run seed
```

### Option 2: Docker Installation

#### 1. Clone the Repository
```bash
git clone <repository-url>
cd TravelPortal
```

#### 2. Create Environment File
```bash
cp .env.example .env

# Update .env with your configuration (especially JWT_SECRET, email settings)
nano .env
```

#### 3. Build and Start Containers
```bash
docker-compose up -d
```

Containers will start automatically and run migrations.

## ⚙️ Configuration

### Backend Configuration (.env)

| Variable | Description | Default |
|----------|-------------|---------|
| `NODE_ENV` | Environment (development/production) | development |
| `PORT` | Backend server port | 5000 |
| `DB_HOST` | PostgreSQL host | localhost |
| `DB_PORT` | PostgreSQL port | 5432 |
| `DB_NAME` | Database name | travel_portal_db |
| `DB_USER` | Database user | postgres |
| `DB_PASSWORD` | Database password | postgres |
| `JWT_SECRET` | JWT signing secret | (change in production) |
| `JWT_EXPIRY` | JWT expiration time | 7d |
| `EMAIL_HOST` | SMTP host | smtp.gmail.com |
| `EMAIL_PORT` | SMTP port | 587 |
| `EMAIL_USER` | Sender email | - |
| `EMAIL_PASSWORD` | Email password/app password | - |
| `FRONTEND_URL` | Frontend URL for CORS | http://localhost:3000 |

### Frontend Configuration (.env)

| Variable | Description | Default |
|----------|-------------|---------|
| `REACT_APP_API_URL` | Backend API base URL | http://localhost:5000/api |

## 🏃 Running the Application

### Without Docker

**Terminal 1 - Backend:**
```bash
cd backend
npm run dev
# Server runs on http://localhost:5000
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm start
# App runs on http://localhost:3000
```

**Terminal 3 - Database Migration (one-time):**
```bash
cd backend
npm run migrate
npm run seed
```

### With Docker

```bash
# Start all services
docker-compose up

# Stop services
docker-compose down

# View logs
docker-compose logs -f backend
docker-compose logs -f frontend
docker-compose logs -f postgres

# Rebuild containers
docker-compose up --build
```

Access the application at:
- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:5000/api
- **Database**: localhost:5432 (postgres)

## 🗄️ Database Setup

### Schema Overview

#### Users Table
```sql
CREATE TABLE users (
  id UUID PRIMARY KEY,
  email VARCHAR(255) UNIQUE NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  first_name VARCHAR(255) NOT NULL,
  last_name VARCHAR(255) NOT NULL,
  phone VARCHAR(20),
  role VARCHAR(50) DEFAULT 'customer',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

#### Flights Table
```sql
CREATE TABLE flights (
  id UUID PRIMARY KEY,
  airline VARCHAR(255) NOT NULL,
  flight_number VARCHAR(50) UNIQUE NOT NULL,
  from_airport VARCHAR(10) NOT NULL,
  to_airport VARCHAR(10) NOT NULL,
  departure_time TIMESTAMP NOT NULL,
  arrival_time TIMESTAMP NOT NULL,
  base_price DECIMAL(10, 2) NOT NULL,
  available_seats INTEGER DEFAULT 180,
  aircraft_type VARCHAR(100),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

#### Bookings Table
```sql
CREATE TABLE bookings (
  id UUID PRIMARY KEY,
  user_id UUID REFERENCES users(id),
  flight_id UUID REFERENCES flights(id),
  booking_reference VARCHAR(50) UNIQUE NOT NULL,
  passenger_info JSONB NOT NULL,
  total_amount DECIMAL(10, 2) NOT NULL,
  booking_status VARCHAR(50) DEFAULT 'pending',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

#### Payments Table
```sql
CREATE TABLE payments (
  id UUID PRIMARY KEY,
  booking_id UUID REFERENCES bookings(id),
  amount DECIMAL(10, 2) NOT NULL,
  payment_method VARCHAR(50) NOT NULL,
  transaction_id VARCHAR(255) UNIQUE,
  payment_status VARCHAR(50) DEFAULT 'pending',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### Running Migrations

**Automatically with Docker:**
```bash
docker-compose up
# Migrations run automatically on startup
```

**Manually:**
```bash
npm run migrate    # Creates tables
npm run seed       # Inserts sample data
```

## 📡 API Endpoints

### Health Check
- `GET /api/health` - Check API status

### Authentication (Users)
- `POST /api/users/register` - Register new user
- `POST /api/users/login` - Login user
- `GET /api/users/profile` - Get current user profile (requires auth)

### Flights
- `GET /api/flights/search?from_airport=DEL&to_airport=BOM&departure_date=2024-01-15` - Search flights
- `GET /api/flights/:id` - Get flight details
- `GET /api/flights` - Get all flights (admin only)
- `POST /api/flights` - Create flight (admin only)

### Bookings
- `POST /api/bookings` - Create booking
- `GET /api/bookings/:id` - Get booking details
- `GET /api/bookings` - Get user bookings (requires auth)
- `POST /api/bookings/:id/addons` - Add add-ons (requires auth)
- `POST /api/bookings/:id/confirm` - Confirm booking

### Payments
- `POST /api/payments/process` - Process payment (requires auth)
- `GET /api/payments/booking/:booking_id` - Get payment details
- `GET /api/payments/verify/:transaction_id` - Verify payment

### Request Headers
- Authorization: `Bearer <JWT_TOKEN>` (for protected routes)
- Content-Type: `application/json`

## 🌐 Frontend Routes

| Route | Component | Description |
|-------|-----------|-------------|
| `/` | HomePage | Landing page with search form |
| `/search` | SearchPage | Flight search results |
| `/flight/:id` | FlightDetailPage | Flight details & passenger info |
| `/booking/:id/addons` | AddOnsPage | Select add-on services |
| `/booking/:id/contact` | ContactPage | Enter contact information |
| `/booking/:id/payment` | PaymentPage | Payment processing |
| `/booking/:id/confirmation` | ConfirmationPage | Booking confirmation |
| `/login` | LoginPage | User login |
| `/register` | RegisterPage | User registration |

## 🐳 Docker Deployment

### Build and Deploy

```bash
# Build images
docker-compose build

# Start services
docker-compose up -d

# Check status
docker-compose ps

# View logs
docker-compose logs -f

# Stop services
docker-compose down

# Remove volumes (careful!)
docker-compose down -v
```

### Production Deployment

For production deployment:

1. Update `.env` with production values
2. Set `NODE_ENV=production`
3. Use strong `JWT_SECRET`
4. Configure email service (Gmail App Password or SendGrid)
5. Setup SSL/TLS certificates
6. Consider using managed PostgreSQL service
7. Add environment-based configuration

## 👨‍💻 Development

### Useful Commands

**Backend:**
```bash
cd backend

# Start with hot reload
npm run dev

# Run migrations
npm run migrate

# Seed database
npm run seed

# Install new package
npm install <package-name>
```

**Frontend:**
```bash
cd frontend

# Start development server
npm start

# Build for production
npm run build

# Run tests
npm test

# Install new package
npm install <package-name>
```

### Code Structure Best Practices

- **Controllers**: Handle request/response logic
- **Models**: Database queries and interactions
- **Services**: Business logic and external integrations
- **Routes**: API endpoint definitions
- **Middlewares**: Authentication, error handling, validation
- **Components**: Reusable UI components
- **Pages**: Full page components
- **Context**: Global state management
- **Services**: API calls and utilities

## 🎯 Project Walkthrough

### Booking Flow

1. **Search** (`/search`)
   - Enter departure, arrival, and date
   - View available flights

2. **Flight Details** (`/flight/:id`)
   - View flight information
   - Add passenger details (name, email, phone)
   - Proceed to add-ons

3. **Add-Ons** (`/booking/:id/addons`)
   - Select optional services (baggage, seats, meals, insurance)
   - Review price summary

4. **Contact** (`/booking/:id/contact`)
   - Enter contact information
   - Provide delivery address

5. **Payment** (`/booking/:id/payment`)
   - Choose payment method
   - Enter card/payment details
   - Process payment

6. **Confirmation** (`/booking/:id/confirmation`)
   - View booking confirmation
   - Receive booking reference
   - Download e-ticket

### Authentication Flow

1. **Register** (`/register`)
   - Create new account
   - JWT token issued
   - Redirect to home

2. **Login** (`/login`)
   - Enter credentials
   - JWT token stored in localStorage
   - Redirect to home

3. **Protected Routes**
   - Check JWT token before access
   - Redirect to login if unauthorized

## 🔮 Future Enhancements

### Phase 2
- [ ] Hotel booking module
- [ ] Car rental module
- [ ] Bus booking module
- [ ] Holiday package management
- [ ] Admin dashboard with analytics
- [ ] Integration with Google Sheets for data export
- [ ] SMS notifications using Twilio

### Phase 3
- [ ] Mobile app (Android/iOS) using React Native
- [ ] Real-time flight updates WebSocket
- [ ] Advanced search filters and sorting
- [ ] Loyalty rewards program
- [ ] Multi-language support (i18n)
- [ ] Payment gateway integration (Stripe, Razorpay)
- [ ] Invoice generation and management

### Phase 4
- [ ] AI-powered flight recommendations
- [ ] Travel insurance integration
- [ ] Visa assistant module
- [ ] Travel blog and guides
- [ ] Review and rating system
- [ ] Referral program
- [ ] Mobile wallet integration

## 🐛 Troubleshooting

### Common Issues

**Port Already in Use**
```bash
# Kill process on port 5000
lsof -ti:5000 | xargs kill -9

# Or use different port
PORT=5001 npm run dev
```

**Database Connection Error**
```bash
# Check PostgreSQL is running
sudo service postgresql status

# Reset database connection
npm run migrate
```

**CORS Errors**
```
Update FRONTEND_URL in backend .env to match your frontend URL
```

**Docker Container Won't Start**
```bash
# Check logs
docker-compose logs backend

# Rebuild container
docker-compose down
docker-compose up --build
```

**npm install Fails**
```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm cache clean --force
npm install
```

## 📝 Demo Credentials

**Admin User:**
```
Email: admin@travelportal.com
Password: admin123
```

**Customer User:**
```
Email: customer@example.com
Password: customer123
```

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🤝 Contributing

1. Fork the repository
2. Create feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to branch (`git push origin feature/AmazingFeature`)
5. Open Pull Request

## 📞 Support

For issues, questions, or suggestions, please create an issue in the repository or contact the development team.

## 🙏 Acknowledgments

- Bootstrap 5 for styling framework
- React community for excellent libraries
- Node.js and Express.js for backend foundation
- PostgreSQL for reliable database

---

**Happy Booking! ✈️**
