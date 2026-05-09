# 🛠️ Development Guide

## Prerequisites

- Node.js 18+
- PostgreSQL 12+
- Docker & Docker Compose (optional)
- Git
- VS Code or preferred editor

## Development Workflow

### 1. Setting Up Development Environment

```bash
# Clone the repository
git clone <repo-url>
cd TravelPortal

# Install dependencies
cd backend && npm install
cd ../frontend && npm install

# Create environment files
cp backend/.env.example backend/.env
cp frontend/.env.example frontend/.env
```

### 2. Database Setup

```bash
cd backend

# Create tables
npm run migrate

# Seed test data
npm run seed

# Verify connection
npm run dev
```

### 3. Starting Development Servers

**Terminal 1 - Backend:**
```bash
cd backend
npm run dev
# Runs on http://localhost:5000
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm start
# Runs on http://localhost:3000
```

## Code Architecture

### Backend Structure

```
backend/src/
├── controllers/     # Request handlers
├── models/          # Database interactions
├── routes/          # Endpoint definitions
├── services/        # Business logic
├── middlewares/     # Auth, validation, error handling
├── config/          # Database, environment
├── constants/       # Enums, constants
└── utils/           # Helper functions
```

### Frontend Structure

```
frontend/src/
├── pages/           # Full page components
├── components/      # Reusable components
├── services/        # API calls
├── context/         # Global state
├── hooks/           # Custom React hooks
├── utils/           # Helper functions
└── styles/          # CSS files
```

## Naming Conventions

### Backend
- **Files**: camelCase (e.g., `userController.js`)
- **Folders**: camelCase (e.g., `controllers/`)
- **Functions**: camelCase (e.g., `searchFlights()`)
- **Classes**: PascalCase (e.g., `class Flight {}`)
- **Constants**: UPPER_SNAKE_CASE (e.g., `const API_KEY = '...'`)

### Frontend
- **Files**: PascalCase for components (e.g., `HomePage.js`)
- **Files**: camelCase for utilities (e.g., `helpers.js`)
- **Folders**: camelCase (e.g., `components/`)
- **Components**: PascalCase (e.g., `export default FlightCard`)
- **Functions**: camelCase (e.g., `const handleSearch = () => {}`)

## API Development

### Creating a New API Endpoint

1. **Create Route** (`backend/src/routes/`)
```javascript
const express = require('express');
const router = express.Router();
const { getHandler } = require('../controllers/resourceController');

router.get('/:id', getHandler);

module.exports = router;
```

2. **Create Controller** (`backend/src/controllers/`)
```javascript
const Resource = require('../models/Resource');
const { asyncHandler } = require('../middlewares/errorHandler');
const ApiResponse = require('../utils/ApiResponse');

exports.getHandler = asyncHandler(async (req, res) => {
  const data = await Resource.findById(req.params.id);
  res.json(new ApiResponse(200, data, 'Success message'));
});
```

3. **Create Model** (`backend/src/models/`)
```javascript
const pool = require('../config/database');

class Resource {
  static async findById(id) {
    const result = await pool.query('SELECT * FROM resources WHERE id = $1', [id]);
    return result.rows[0];
  }
}

module.exports = Resource;
```

4. **Register Route** (`backend/src/app.js`)
```javascript
const resourceRoutes = require('./routes/resourceRoutes');
app.use('/api/resources', resourceRoutes);
```

### Error Handling

```javascript
const ApiError = require('../utils/ApiError');

// Throw error
throw new ApiError('Resource not found', 404);

// Async handler catches and passes to middleware
// Global error handler sends response
```

## Frontend Development

### Creating a New Page

1. **Create Page Component** (`frontend/src/pages/ResourcePage.js`)
```javascript
import React, { useState, useEffect } from 'react';
import { resourceService } from '../services/flightService';

const ResourcePage = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    resourceService.getResource()
      .then(res => setData(res.data.data))
      .catch(err => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error}</div>;

  return (
    <div className="container py-5">
      {/* Content */}
    </div>
  );
};

export default ResourcePage;
```

2. **Add Route** (`frontend/src/App.js`)
```javascript
import ResourcePage from './pages/ResourcePage';

<Route path="/resource" element={<ResourcePage />} />
```

3. **Create Service** (`frontend/src/services/flightService.js`)
```javascript
export const resourceService = {
  getResource: () => axiosInstance.get('/resources'),
};
```

## Database Operations

### Querying

```javascript
// Single row
const result = await pool.query('SELECT * FROM flights WHERE id = $1', [id]);
const flight = result.rows[0];

// Multiple rows
const result = await pool.query('SELECT * FROM flights WHERE from_airport = $1', [airport]);
const flights = result.rows;

// With JOIN
const result = await pool.query(`
  SELECT b.*, f.airline, f.flight_number 
  FROM bookings b 
  JOIN flights f ON b.flight_id = f.id 
  WHERE b.id = $1
`, [id]);
```

### Inserting

```javascript
const { v4: uuidv4 } = require('uuid');

const result = await pool.query(
  'INSERT INTO flights (id, airline, flight_number) VALUES ($1, $2, $3) RETURNING *',
  [uuidv4(), 'Air India', 'AI101']
);
const newFlight = result.rows[0];
```

### Updating

```javascript
const result = await pool.query(
  'UPDATE bookings SET booking_status = $1, updated_at = NOW() WHERE id = $2 RETURNING *',
  ['confirmed', bookingId]
);
```

### Transactions

```javascript
const client = await pool.connect();

try {
  await client.query('BEGIN');
  
  await client.query('UPDATE flights SET available_seats = available_seats - 1 WHERE id = $1', [flightId]);
  await client.query('INSERT INTO bookings (...) VALUES (...)', [...]); 
  
  await client.query('COMMIT');
} catch (error) {
  await client.query('ROLLBACK');
  throw error;
} finally {
  client.release();
}
```

## Common Development Tasks

### Adding a New Database Column

1. **Create Migration**
```sql
ALTER TABLE table_name ADD COLUMN new_column DATA_TYPE;
```

2. **Update Model** to include new field

3. **Update API Response** if needed

### Adding a New Feature

1. **Design API endpoints** (document in FEATURES.md)
2. **Create database tables/columns**
3. **Implement backend** (routes → controller → model → service)
4. **Implement frontend** (pages → components → service → context)
5. **Test thoroughly**
6. **Update documentation**

### Debugging

**Backend:**
```javascript
// Add console logs
console.log('Debug message:', variable);

// Check database directly
psql -U postgres -d travel_portal_db -c "SELECT * FROM bookings;"

// View server logs
npm run dev
```

**Frontend:**
```javascript
// Browser DevTools (F12)
// Console tab for errors
// Network tab for API calls
// React DevTools extension

// Add debug logs
console.log('State:', state);
```

## Testing

### Manual Testing Checklist

- [ ] User can search flights
- [ ] Flight details display correctly
- [ ] Passenger information saves
- [ ] Add-ons selection works
- [ ] Contact form validates
- [ ] Payment processes successfully
- [ ] Confirmation email sent
- [ ] Booking reference unique

### Testing Sample Booking

```bash
1. Search: DEL → BOM (adjust date)
2. Select first flight
3. Add 2 passengers (use test@example.com)
4. Select 2 add-ons
5. Enter contact info
6. Process payment (card payment)
7. Verify confirmation page
```

## Performance Optimization

### Database
- Use indexes on frequently queried columns
- Avoid SELECT * (specify columns)
- Use LIMIT for pagination
- Monitor slow queries

### Frontend
- Code splitting with React.lazy()
- Image optimization
- Debounce/throttle event handlers
- Lazy load list items

### API
- Implement pagination
- Use select fields to reduce payload
- Cache appropriate responses
- Compress responses with gzip

## Security Checklist

- [ ] No sensitive data in logs
- [ ] Parameterized queries always
- [ ] Validate all inputs
- [ ] Authenticate protected routes
- [ ] Use HTTPS in production
- [ ] Rotate JWT secrets periodically
- [ ] Hash passwords with bcryptjs
- [ ] Limit request size
- [ ] Rate limiting on endpoints
- [ ] CORS properly configured

## Git Workflow

```bash
# Create feature branch
git checkout -b feature/feature-name

# Make changes and commit
git add .
git commit -m "feat: add new feature"

# Push to remote
git push origin feature/feature-name

# Create Pull Request and review
```

### Commit Message Format

```
type: description

feat: add flight search functionality
fix: resolve booking confirmation email issue
docs: update API documentation
refactor: simplify payment service
test: add flight search tests
chore: update dependencies
```

## Useful Commands

### Backend
```bash
cd backend

# Development
npm run dev              # Start with hot reload
npm run migrate          # Run migrations
npm run seed            # Seed test data

# Database
psql -U postgres travel_portal_db  # Connect to DB
```

### Frontend
```bash
cd frontend

# Development
npm start               # Start dev server
npm run build          # Build for production
npm test               # Run tests
```

### Docker
```bash
# Build and start
docker-compose up --build

# View logs
docker-compose logs -f backend

# Stop services
docker-compose down

# Reset everything
docker-compose down -v
```

## Environment Variables

### Backend (.env)
```
NODE_ENV=development
PORT=5000
DB_HOST=localhost
DB_PORT=5432
DB_NAME=travel_portal_db
DB_USER=postgres
DB_PASSWORD=postgres
JWT_SECRET=dev-secret-key-change-in-production
```

### Frontend (.env)
```
REACT_APP_API_URL=http://localhost:5000/api
```

## Troubleshooting

**Port already in use:**
```bash
lsof -ti:5000 | xargs kill -9
```

**Database won't connect:**
```bash
# Check PostgreSQL status
sudo service postgresql status

# Reset database
npm run migrate
npm run seed
```

**Dependencies issue:**
```bash
rm -rf node_modules package-lock.json
npm cache clean --force
npm install
```

## Resources

- [Express.js Documentation](https://expressjs.com/)
- [React Documentation](https://react.dev/)
- [Bootstrap 5 Documentation](https://getbootstrap.com/docs/5.0/)
- [PostgreSQL Documentation](https://www.postgresql.org/docs/)
- [Docker Documentation](https://docs.docker.com/)

---

**Happy Coding! 💻**
