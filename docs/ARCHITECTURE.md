# FreshGuard 360 — Architecture

## 1. Overview

FreshGuard 360 is being developed as a modular store-operations platform for fresh-food inventory and expiry management.

The current implementation is primarily a **React frontend prototype** with an initial Node.js/Express backend foundation.

The target architecture will eventually connect:

```text
React Web Application
        ↓
REST API
        ↓
Node.js + Express + TypeScript
        ↓
PostgreSQL
        ↓
Inventory / Expiry / Waste / Transfer Data
```

A React Native application is planned as a separate client for store employees.

---

## 2. Current Architecture

The current project can be viewed as two main areas:

```text
FreshGuard 360
│
├── Web Frontend
│   └── React + Vite
│
├── Backend Foundation
│   └── Node.js + Express + TypeScript
│
├── Database
│   └── Planned PostgreSQL integration
│
└── Mobile
    └── Planned React Native application
```

The frontend currently uses prototype/sample data to demonstrate the business workflow.

The backend currently provides an initial API foundation and risk-related logic, but full database integration is still part of the next development phase.

---

## 3. Frontend Architecture

The frontend is built using React and Vite.

Main structure:

```text
web/
└── src/
    ├── components/
    ├── hooks/
    ├── pages/
    ├── services/
    ├── store/
    ├── types/
    ├── utils/
    ├── App.jsx
    ├── index.css
    └── main.jsx
```

### Main Responsibilities

**App.jsx**

Controls the main application structure and page-level navigation.

**components/**

Contains reusable UI elements.

Examples include:

- Cards
- Navigation elements
- Product sections
- Dashboard sections
- Status/risk indicators

**pages/**

Represents major application views.

Current views include:

- Overview
- Inventory
- Expiry Risk
- Waste
- Transfers

**services/**

Reserved for API and external service communication.

**store/**

Reserved for application state management.

**hooks/**

Reserved for reusable React hooks.

**types/**

Reserved for shared data/type definitions as TypeScript adoption expands.

**utils/**

Contains reusable helper logic.

---

## 4. Business Workflow

The main business workflow is:

```text
Product Inventory
       ↓
Expiry Information
       ↓
Risk Calculation
       ↓
Recommended Action
       ↓
Store Staff Decision
       ↓
Waste / Discount / Promotion / Transfer
       ↓
Analytics
```

The purpose of this workflow is to connect raw inventory information with an operational decision.

---

## 5. Risk Engine

The current risk engine is rule-based.

Inputs:

```text
expiryDays
stock
```

Example decision:

```text
IF expiryDays <= 0 AND stock > 0
    Risk = High

ELSE IF expiryDays <= 2 AND stock >= 10
    Risk = High

ELSE IF expiryDays <= 3
    Risk = Medium

ELSE
    Risk = Low
```

Recommended actions:

```text
High
  → Discount

Medium
  → Promote

Low
  → Normal
```

The rule-based approach is intentional because it is:

- Easy to understand
- Easy to test
- Easy to modify
- Transparent to store staff
- Suitable for an early prototype

A future version can add expected demand and historical sales data.

---

## 6. Backend Architecture

The backend uses:

```text
Node.js
   +
Express
   +
TypeScript
```

Current backend structure:

```text
backend/
├── middleware/
├── routes/
├── utils/
├── db.js
├── seed.js
└── server.ts
```

### Current API Foundation

The backend currently includes endpoints for:

```text
GET /api/health
GET /api/products
```

The product endpoint demonstrates how product information can be processed through the risk engine before being returned to the frontend.

---

## 7. Planned Database Architecture

PostgreSQL is planned as the persistent data layer.

Potential core entities include:

```text
Users
Stores
Products
Inventory
Expiry Records
Waste Records
Transfers
Demand Data
Audit Records
```

Possible relationships:

```text
Store
  │
  ├── Inventory
  │      └── Product
  │
  ├── Waste Records
  │      └── Product
  │
  └── Transfer Records
         └── Product
```

The final schema will be designed before implementing full database integration.

---

## 8. Target Data Flow

The intended end-to-end flow is:

```text
        React Web / React Native
                  ↓
              REST API
                  ↓
       Node.js + Express + TS
                  ↓
       Validation / Business Logic
                  ↓
             PostgreSQL
                  ↓
              Response
                  ↓
       React State / UI Update
```

The frontend should not communicate directly with PostgreSQL.

The backend will act as the controlled layer between clients and the database.

---

## 9. Future Mobile Architecture

A React Native application is planned for store employees.

Potential workflow:

```text
Employee Mobile App
        ↓
View Tasks
        ↓
Check Expiry
        ↓
Scan Product
        ↓
Update Inventory
        ↓
Receive Notification
        ↓
API
```

Potential native features include:

- Camera
- Push notifications
- Permissions
- Navigation
- Deep linking
- Networking

These are planned features and are not part of the current completed implementation.

---

## 10. Design Principles

The project follows these principles:

### Simplicity

Start with understandable solutions instead of unnecessary complexity.

### Incremental Development

Build one working layer at a time.

### Separation of Concerns

Keep UI, business logic, API communication, and database responsibilities separate.

### Explainability

Risk decisions should be understandable to the person using the system.

### Reusability

Common UI and logic should be extracted into reusable components/functions.

### Testability

Business rules and important application behaviour should eventually be covered by automated tests.

---

## 11. Current vs Target Architecture

| Area | Current | Target |
|---|---|---|
| Web UI | React + Vite | React + optimized state/API architecture |
| Data | Prototype/sample data | PostgreSQL |
| API | Initial Node/Express foundation | Complete REST API |
| Business logic | Basic rule-based risk engine | Risk + demand-aware decisions |
| Authentication | Not implemented | Planned |
| Testing | Not completed | Jest + React Testing Library |
| Mobile | Planned | React Native |
| Notifications | Not implemented | Planned |
| Camera | Not implemented | Planned |
| i18n | Not implemented | Planned |

---

## 12. Architectural Goal

The final goal is not simply to create multiple screens.

The goal is to create a connected workflow:

```text
Data
 ↓
Decision
 ↓
Action
 ↓
Outcome
 ↓
Analytics
```

This allows FreshGuard 360 to demonstrate how frontend development can evolve into a complete business-oriented software solution.