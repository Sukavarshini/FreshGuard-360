# FreshGuard 360 — API Documentation

## 1. Overview

FreshGuard 360 uses a Node.js + Express backend as the foundation for connecting the frontend application with business logic and, in the next phase, a PostgreSQL database.

The current API is an initial prototype.

The frontend is currently not fully dependent on the API. Full frontend-to-backend integration is planned as the next development step.

---

## 2. Base URL

When running locally:

```text
http://localhost:5000/api
```

---

## 3. Health Check

### GET `/health`

Checks whether the FreshGuard backend is running.

### Request

```http
GET /api/health
```

### Example Response

```json
{
  "status": "ok",
  "application": "FreshGuard 360",
  "message": "FreshGuard API is running"
}
```

---

## 4. Products

### GET `/products`

Returns the current prototype product list with calculated risk and recommended action.

### Request

```http
GET /api/products
```

### Example Response

```json
[
  {
    "id": 1,
    "name": "Fresh Milk",
    "category": "Dairy",
    "stock": 24,
    "price": 58,
    "expiryDays": 0,
    "risk": "High",
    "action": "Discount"
  },
  {
    "id": 2,
    "name": "Strawberries",
    "category": "Fruits",
    "stock": 12,
    "price": 180,
    "expiryDays": 1,
    "risk": "High",
    "action": "Discount"
  }
]
```

---

## 5. Risk Calculation

The current backend uses a simple rule-based risk calculation.

### Inputs

```text
expiryDays
stock
```

### Rules

```text
IF expiryDays <= 0 AND stock > 0
    → High

ELSE IF expiryDays <= 2 AND stock >= 10
    → High

ELSE IF expiryDays <= 3
    → Medium

ELSE
    → Low
```

---

## 6. Recommended Actions

The risk level is mapped to a basic store action.

```text
High
    → Discount

Medium
    → Promote

Low
    → Normal
```

This is an initial business rule and will be expanded as the project develops.

---

## 7. Current API Flow

The current product API follows this basic flow:

```text
Product Data
    ↓
calculateRisk()
    ↓
Risk Level
    ↓
getRecommendedAction()
    ↓
API Response
```

Example:

```text
Fresh Milk
Stock: 24
Expiry: 0 days
        ↓
Risk: High
        ↓
Action: Discount
```

---

## 8. Planned API Endpoints

As the project moves toward the complete application, the API is expected to expand.

### Inventory

```text
GET    /api/inventory
GET    /api/inventory/:id
POST   /api/inventory
PUT    /api/inventory/:id
```

### Expiry

```text
GET    /api/expiry
GET    /api/expiry/high-risk
```

### Waste

```text
GET    /api/waste
POST   /api/waste
```

### Transfers

```text
GET    /api/transfers
POST   /api/transfers
PUT    /api/transfers/:id
```

### Dashboard

```text
GET    /api/dashboard/summary
```

### Authentication

Authentication and authorization endpoints will be considered when the backend and database layers are implemented.

---

## 9. Planned Database Integration

The future API will use PostgreSQL for persistent storage.

Expected flow:

```text
React
  ↓
API Request
  ↓
Express Route
  ↓
Validation
  ↓
Business Logic
  ↓
PostgreSQL
  ↓
API Response
  ↓
React UI
```

The frontend will not directly access the database.

---

## 10. Error Handling

A future API version will standardize error responses.

Example:

```json
{
  "success": false,
  "message": "Product not found"
}
```

The API will eventually handle:

- Invalid input
- Missing resources
- Database errors
- Authentication errors
- Authorization errors
- Server errors

---

## 11. API Integration Plan

The frontend integration will be developed incrementally.

### Step 1

Connect the React application to the product API.

### Step 2

Replace prototype product data with API data.

### Step 3

Add loading and error states.

### Step 4

Add PostgreSQL persistence.

### Step 5

Add inventory, expiry, waste, and transfer APIs.

### Step 6

Connect the dashboard to real operational data.

---

## 12. Current API Status

| Feature | Status |
|---|---|
| Express server | Implemented |
| Health endpoint | Implemented |
| Product endpoint | Implemented |
| Risk calculation | Implemented |
| Recommended action | Implemented |
| Frontend API integration | Next phase |
| PostgreSQL connection | Planned |
| Authentication | Planned |
| Inventory CRUD | Planned |
| Waste API | Planned |
| Transfer API | Planned |
| Dashboard API | Planned |

---

## 13. Important Note

The current API is a learning/prototype foundation.

It should not be considered production-ready.

Production implementation would require:

- Database persistence
- Authentication
- Authorization
- Validation
- Secure configuration
- Structured logging
- Error handling
- Automated tests
- API documentation
- Monitoring
- Security review