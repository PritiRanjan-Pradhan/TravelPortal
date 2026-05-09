# 🚀 Quick Start Guide - Travel Portal

## ⚡ Quick Setup (5 minutes)

### Using Docker (Recommended)

```bash
# 1. Clone and setup
cd TravelPortal

# 2. Copy environment file
cp .env.example .env

# 3. Start everything
docker-compose up

# 4. Access the application
# Frontend: http://localhost:3000
# Backend API: http://localhost:5000/api
# Database: localhost:5432
```

### Without Docker

```bash
# 1. Backend Setup
cd backend
npm install
cp .env.example .env
npm run migrate
npm run seed
npm run dev

# 2. Frontend Setup (in new terminal)
cd frontend
npm install
npm start

# Access: http://localhost:3000
```

## 📋 Demo Accounts

**Admin Dashboard:**
- Email: `admin@travelportal.com`
- Password: `admin123`

**Customer:**
- Email: `customer@example.com`
- Password: `customer123`

## 🔧 Key Configuration

**Update `.env` file with:**
```
JWT_SECRET=your-secure-secret-key
EMAIL_USER=your-email@gmail.com
EMAIL_PASSWORD=your-app-password
```

## 📚 Project Structure

```
backend/          - Node.js/Express API
├── src/
│   ├── controllers/   - Business logic
│   ├── models/        - Database models
│   ├── routes/        - API endpoints
│   ├── services/      - External services
│   └── middlewares/   - Auth, validation

frontend/         - React application
├── src/
│   ├── pages/         - Page components
│   ├── components/    - Reusable components
│   ├── services/      - API calls
│   ├── context/       - State management
│   └── styles/        - Bootstrap + CSS

docker-compose.yml    - Multi-container orchestration
```

## 🎯 Booking Flow

1. **Search Flights** - Enter departure, arrival, date
2. **View Details** - Select flight and add passengers
3. **Select Add-ons** - Baggage, seats, meals, insurance
4. **Contact Info** - Shipping and contact details
5. **Payment** - Card, UPI, or Net Banking
6. **Confirmation** - Booking reference and email

## 🔌 API Endpoints

### Search & Flights
- `GET /api/flights/search?from_airport=DEL&to_airport=BOM&departure_date=2024-01-15`
- `GET /api/flights/:id`

### User Management
- `POST /api/users/register`
- `POST /api/users/login`
- `GET /api/users/profile` (auth required)

### Bookings
- `POST /api/bookings`
- `GET /api/bookings/:id`
- `POST /api/bookings/:id/addons`
- `POST /api/bookings/:id/confirm`

### Payments
- `POST /api/payments/process`
- `GET /api/payments/booking/:booking_id`

## 📦 Tech Stack

**Backend**: Node.js, Express, PostgreSQL, JWT, Nodemailer
**Frontend**: React, Bootstrap 5, Axios, React Router
**DevOps**: Docker, Docker Compose, Nginx

## 🐛 Troubleshooting

**Port already in use?**
```bash
# Change port in .env or kill process
lsof -ti:5000 | xargs kill -9
```

**Database won't connect?**
```bash
# Reset database
npm run migrate
npm run seed
```

**CORS errors?**
Update `FRONTEND_URL` in backend `.env`

**Docker container issues?**
```bash
docker-compose down
docker-compose up --build
```

## 📖 Full Documentation

See [README.md](./README.md) for comprehensive documentation

## 🚀 Deploy to Production

1. Update `.env` with production values
2. Set `NODE_ENV=production`
3. Use strong JWT_SECRET
4. Configure email service (Gmail App Password)
5. Setup SSL/TLS certificates
6. Use managed PostgreSQL service
7. Deploy with Docker or traditional hosting

## 🤝 Support

For issues: Check [README.md](./README.md) or create an issue

---

**Let's Build Something Amazing! ✈️**
