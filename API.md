# 📡 API Documentation

## Base URL

```
Development: http://localhost:5000/api
Production: https://api.travelportal.com/api
```

## Authentication

All protected endpoints require a JWT token in the Authorization header:

```
Authorization: Bearer <jwt_token>
```

## Response Format

### Success Response
```json
{
  "statusCode": 200,
  "data": {...},
  "message": "Operation successful",
  "success": true
}
```

### Error Response
```json
{
  "statusCode": 400,
  "message": "Error description",
  "success": false
}
```

## Status Codes

| Code | Meaning |
|------|---------|
| 200 | OK - Request successful |
| 201 | Created - Resource created successfully |
| 400 | Bad Request - Invalid parameters |
| 401 | Unauthorized - Missing or invalid token |
| 403 | Forbidden - Insufficient permissions |
| 404 | Not Found - Resource not found |
| 409 | Conflict - Resource already exists |
| 500 | Internal Server Error |

---

## Endpoints

### Health Check

#### Get API Status
```
GET /health
```

**Response:**
```json
{
  "status": "OK",
  "message": "Travel Portal API is running"
}
```

---

## Authentication Endpoints

### User Registration

```
POST /users/register
```

**Request Body:**
```json
{
  "email": "user@example.com",
  "password": "securePassword123",
  "first_name": "John",
  "last_name": "Doe",
  "phone": "9876543210"
}
```

**Response (201):**
```json
{
  "statusCode": 201,
  "data": {
    "user": {
      "id": "uuid",
      "email": "user@example.com",
      "first_name": "John",
      "last_name": "Doe",
      "phone": "9876543210",
      "created_at": "2024-01-15T10:30:00Z"
    },
    "token": "eyJhbGciOiJIUzI1NiIs..."
  },
  "message": "User registered successfully",
  "success": true
}
```

**Validation:**
- Email must be valid email format
- Email must be unique
- Password minimum 6 characters
- Phone must be 10 digits
- All fields required

---

### User Login

```
POST /users/login
```

**Request Body:**
```json
{
  "email": "user@example.com",
  "password": "securePassword123"
}
```

**Response (200):**
```json
{
  "statusCode": 200,
  "data": {
    "user": {
      "id": "uuid",
      "email": "user@example.com",
      "first_name": "John",
      "last_name": "Doe",
      "phone": "9876543210"
    },
    "token": "eyJhbGciOiJIUzI1NiIs..."
  },
  "message": "Login successful",
  "success": true
}
```

**Error Response (401):**
```json
{
  "statusCode": 401,
  "message": "Invalid email or password",
  "success": false
}
```

---

### Get Current User Profile

```
GET /users/profile
Authorization: Bearer <token>
```

**Response (200):**
```json
{
  "statusCode": 200,
  "data": {
    "id": "uuid",
    "email": "user@example.com",
    "first_name": "John",
    "last_name": "Doe",
    "phone": "9876543210",
    "created_at": "2024-01-15T10:30:00Z"
  },
  "message": "User details retrieved successfully",
  "success": true
}
```

---

## Flight Endpoints

### Search Flights

```
GET /flights/search?from_airport=DEL&to_airport=BOM&departure_date=2024-01-20
```

**Query Parameters:**
- `from_airport` (required): 3-letter airport code
- `to_airport` (required): 3-letter airport code
- `departure_date` (required): YYYY-MM-DD format

**Response (200):**
```json
{
  "statusCode": 200,
  "data": [
    {
      "id": "uuid",
      "airline": "Air India",
      "flight_number": "AI101",
      "from_airport": "DEL",
      "to_airport": "BOM",
      "departure_time": "2024-01-20T08:00:00Z",
      "arrival_time": "2024-01-20T10:30:00Z",
      "base_price": 5500,
      "available_seats": 180,
      "aircraft_type": "Boeing 737",
      "created_at": "2024-01-15T10:30:00Z"
    },
    {
      "id": "uuid",
      "airline": "Indigo",
      "flight_number": "IND45",
      "from_airport": "DEL",
      "to_airport": "BOM",
      "departure_time": "2024-01-20T10:15:00Z",
      "arrival_time": "2024-01-20T12:45:00Z",
      "base_price": 4800,
      "available_seats": 150,
      "aircraft_type": "Airbus A320",
      "created_at": "2024-01-15T10:30:00Z"
    }
  ],
  "message": "Flights found successfully",
  "success": true
}
```

**Error Response (400):**
```json
{
  "statusCode": 400,
  "message": "Missing required search parameters",
  "success": false
}
```

---

### Get Flight Details

```
GET /flights/:id
```

**Path Parameters:**
- `id` (required): Flight UUID

**Response (200):**
```json
{
  "statusCode": 200,
  "data": {
    "id": "uuid",
    "airline": "Air India",
    "flight_number": "AI101",
    "from_airport": "DEL",
    "to_airport": "BOM",
    "departure_time": "2024-01-20T08:00:00Z",
    "arrival_time": "2024-01-20T10:30:00Z",
    "base_price": 5500,
    "available_seats": 180,
    "aircraft_type": "Boeing 737",
    "created_at": "2024-01-15T10:30:00Z"
  },
  "message": "Flight details retrieved successfully",
  "success": true
}
```

**Error Response (404):**
```json
{
  "statusCode": 404,
  "message": "Flight not found",
  "success": false
}
```

---

### Get All Flights (Admin)

```
GET /flights
Authorization: Bearer <admin_token>
```

**Response (200):** Array of all flights (same as search)

---

### Create Flight (Admin)

```
POST /flights
Authorization: Bearer <admin_token>
```

**Request Body:**
```json
{
  "airline": "Air India",
  "flight_number": "AI102",
  "from_airport": "DEL",
  "to_airport": "BOM",
  "departure_time": "2024-01-20T14:00:00Z",
  "arrival_time": "2024-01-20T16:30:00Z",
  "base_price": 5500,
  "available_seats": 180,
  "aircraft_type": "Boeing 737"
}
```

**Response (201):** Created flight object

---

## Booking Endpoints

### Create Booking

```
POST /bookings
```

**Request Body:**
```json
{
  "flight_id": "uuid",
  "passenger_info": [
    {
      "name": "John Doe",
      "email": "john@example.com",
      "phone": "9876543210"
    },
    {
      "name": "Jane Doe",
      "email": "jane@example.com",
      "phone": "9876543211"
    }
  ],
  "total_amount": 11000
}
```

**Response (201):**
```json
{
  "statusCode": 201,
  "data": {
    "id": "uuid",
    "user_id": "uuid",
    "flight_id": "uuid",
    "booking_reference": "BK1705316400000",
    "passenger_info": [...],
    "total_amount": 11000,
    "booking_status": "pending",
    "created_at": "2024-01-20T08:00:00Z"
  },
  "message": "Booking created successfully",
  "success": true
}
```

**Validation:**
- Flight must exist
- Sufficient seats available
- Passenger info required (name, email, phone)
- At least one passenger

---

### Get Booking Details

```
GET /bookings/:id
```

**Path Parameters:**
- `id` (required): Booking UUID

**Response (200):**
```json
{
  "statusCode": 200,
  "data": {
    "id": "uuid",
    "user_id": "uuid",
    "flight_id": "uuid",
    "booking_reference": "BK1705316400000",
    "passenger_info": [...],
    "total_amount": 11000,
    "booking_status": "pending",
    "airline": "Air India",
    "flight_number": "AI101",
    "from_airport": "DEL",
    "to_airport": "BOM",
    "departure_time": "2024-01-20T08:00:00Z",
    "arrival_time": "2024-01-20T10:30:00Z",
    "base_price": 5500,
    "created_at": "2024-01-20T08:00:00Z"
  },
  "message": "Booking details retrieved successfully",
  "success": true
}
```

---

### Get User Bookings

```
GET /bookings
Authorization: Bearer <token>
```

**Response (200):**
```json
{
  "statusCode": 200,
  "data": [
    {
      "id": "uuid",
      "user_id": "uuid",
      "flight_id": "uuid",
      "booking_reference": "BK1705316400000",
      "passenger_info": [...],
      "total_amount": 11000,
      "booking_status": "confirmed",
      "created_at": "2024-01-20T08:00:00Z"
    }
  ],
  "message": "User bookings retrieved successfully",
  "success": true
}
```

---

### Add Add-Ons to Booking

```
POST /bookings/:id/addons
Authorization: Bearer <token>
```

**Path Parameters:**
- `id` (required): Booking UUID

**Request Body:**
```json
{
  "addOns": [
    {
      "type": "baggage",
      "quantity": 1,
      "price": 1500
    },
    {
      "type": "meal",
      "quantity": 2,
      "price": 800
    }
  ]
}
```

**Response (200):**
```json
{
  "statusCode": 200,
  "data": [
    {
      "id": "uuid",
      "booking_id": "uuid",
      "addon_type": "baggage",
      "quantity": 1,
      "price": 1500,
      "created_at": "2024-01-20T08:00:00Z"
    },
    {
      "id": "uuid",
      "booking_id": "uuid",
      "addon_type": "meal",
      "quantity": 2,
      "price": 800,
      "created_at": "2024-01-20T08:00:00Z"
    }
  ],
  "message": "Add-ons added successfully",
  "success": true
}
```

**Valid Add-On Types:**
- `baggage` - Extra baggage
- `seat` - Seat selection
- `meal` - Meal package
- `insurance` - Travel insurance

---

### Confirm Booking

```
POST /bookings/:id/confirm
```

**Path Parameters:**
- `id` (required): Booking UUID

**Request Body:**
```json
{
  "email": "user@example.com"
}
```

**Response (200):**
```json
{
  "statusCode": 200,
  "data": {
    "id": "uuid",
    "booking_reference": "BK1705316400000",
    "booking_status": "confirmed",
    "updated_at": "2024-01-20T08:15:00Z"
  },
  "message": "Booking confirmed successfully",
  "success": true
}
```

**Side Effects:**
- Sends confirmation email to provided email
- Updates booking status to "confirmed"

---

## Payment Endpoints

### Process Payment

```
POST /payments/process
Authorization: Bearer <token>
```

**Request Body:**
```json
{
  "booking_id": "uuid",
  "amount": 11000,
  "payment_method": "card"
}
```

**Response (200):**
```json
{
  "statusCode": 200,
  "data": {
    "id": "uuid",
    "booking_id": "uuid",
    "amount": 11000,
    "payment_method": "card",
    "transaction_id": "TXN1705316400000",
    "payment_status": "completed",
    "created_at": "2024-01-20T08:00:00Z"
  },
  "message": "Payment processed successfully",
  "success": true
}
```

**Payment Methods:**
- `card` - Credit/Debit Card
- `upi` - UPI Payment
- `netbanking` - Net Banking

**Response (Failed Payment):**
```json
{
  "statusCode": 200,
  "data": {
    "id": "uuid",
    "booking_id": "uuid",
    "amount": 11000,
    "payment_method": "card",
    "transaction_id": "TXN1705316400000",
    "payment_status": "failed",
    "created_at": "2024-01-20T08:00:00Z"
  },
  "message": "Payment processed successfully",
  "success": true
}
```

**Note:** Check `payment_status` in response to verify if payment succeeded

---

### Get Payment Details

```
GET /payments/booking/:booking_id
```

**Path Parameters:**
- `booking_id` (required): Booking UUID

**Response (200):**
```json
{
  "statusCode": 200,
  "data": {
    "id": "uuid",
    "booking_id": "uuid",
    "amount": 11000,
    "payment_method": "card",
    "transaction_id": "TXN1705316400000",
    "payment_status": "completed",
    "created_at": "2024-01-20T08:00:00Z"
  },
  "message": "Payment details retrieved successfully",
  "success": true
}
```

---

### Verify Payment

```
GET /payments/verify/:transaction_id
```

**Path Parameters:**
- `transaction_id` (required): Transaction ID

**Response (200):**
```json
{
  "statusCode": 200,
  "data": {
    "transaction_id": "TXN1705316400000",
    "verified": true,
    "timestamp": "2024-01-20T08:00:00Z"
  },
  "message": "Payment verified successfully",
  "success": true
}
```

---

## Error Handling

### Common Error Responses

**Invalid Token (401):**
```json
{
  "statusCode": 401,
  "message": "Invalid or expired token",
  "success": false
}
```

**Forbidden (403):**
```json
{
  "statusCode": 403,
  "message": "Admin access required",
  "success": false
}
```

**Validation Error (400):**
```json
{
  "statusCode": 400,
  "message": "Missing required fields",
  "success": false
}
```

**Server Error (500):**
```json
{
  "statusCode": 500,
  "message": "Internal Server Error",
  "success": false
}
```

---

## Rate Limiting

- Currently unlimited (implement in production)
- Recommended: 100 requests per minute per IP
- Payment endpoints: 10 requests per minute per user

---

## Example Workflows

### Complete Booking Flow

```
1. POST /users/register
   → Get token

2. GET /flights/search?from_airport=DEL&to_airport=BOM&departure_date=2024-01-20
   → Get available flights

3. POST /bookings
   → Create booking, get booking_id

4. POST /bookings/:id/addons
   → Add services

5. POST /payments/process
   → Process payment

6. POST /bookings/:id/confirm
   → Confirm and send email
```

### Guest Booking (No Login)

```
1. GET /flights/search
   → Get available flights

2. POST /bookings (user_id optional)
   → Create booking

3. POST /bookings/:id/addons
   → Add services

4. POST /payments/process
   → Process payment (without auth - extensible)

5. POST /bookings/:id/confirm
   → Confirm booking
```

---

## Testing with cURL

### Search Flights
```bash
curl -X GET "http://localhost:5000/api/flights/search?from_airport=DEL&to_airport=BOM&departure_date=2024-01-20"
```

### Register User
```bash
curl -X POST "http://localhost:5000/api/users/register" \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "password123",
    "first_name": "Test",
    "last_name": "User",
    "phone": "9876543210"
  }'
```

### Create Booking
```bash
curl -X POST "http://localhost:5000/api/bookings" \
  -H "Content-Type: application/json" \
  -d '{
    "flight_id": "flight-uuid",
    "passenger_info": [{"name": "John", "email": "john@test.com", "phone": "9876543210"}],
    "total_amount": 5500
  }'
```

---

## API Version

Current API Version: **1.0.0**

Last Updated: April 26, 2024
