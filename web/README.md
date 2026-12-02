# FreshGuard 360

## Fresh Food Intelligence & Store Operations Platform

FreshGuard 360 is a project prototype designed to help supermarket stores monitor fresh-food inventory, identify expiry risks, reduce avoidable food waste, and support better operational decisions.

The project is being developed as a practical application of the web development and software engineering concepts covered during my training.

> **Project status:** Phase 1 / Frontend-focused prototype  
> The current implementation mainly focuses on the React-based web interface and business workflow visualization. Backend integration, PostgreSQL, mobile development, testing, and advanced features are planned for the next phases.

---

## Project Objective

The objective of FreshGuard 360 is to evolve from a frontend prototype into a complete digital platform that can:

- Monitor fresh-food inventory
- Identify products approaching or reaching expiry
- Classify expiry risk
- Recommend appropriate store actions
- Track waste and recovery opportunities
- Support stock transfer decisions
- Provide operational dashboards and analytics
- Eventually provide a mobile workflow for store employees

### Core Business Workflow

```text
Inventory + Expiry
        ↓
   Risk Evaluation
        ↓
 Recommended Action
        ↓
 Store Staff Decision
        ↓
Waste / Discount / Promotion / Transfer
        ↓
     Analytics
```

---

## Current Progress

The current phase focuses mainly on the **frontend implementation**.

### Implemented

- React + Vite project setup
- Dashboard interface
- Sidebar navigation
- Overview page
- Inventory page
- Expiry Risk page
- Waste page
- Transfers page
- Product information cards
- Risk/status indicators
- Inventory health presentation
- Expiry exposure visualization
- Transfer opportunity visualization
- Sustainability impact section
- Responsive UI styling
- Initial business-rule logic for expiry risk
- Initial Node.js/Express API foundation

### In Progress / Next Phase

- Connect React frontend to backend APIs
- PostgreSQL database
- Persistent inventory data
- Authentication and authorization
- Complete inventory/expiry/waste/transfer APIs
- API error and loading handling
- State management
- Testing
- React Native employee application
- Camera-based product scanning
- Notifications
- Multilingual support
- Performance optimization

---

## Technology Stack

### Current

| Technology | Purpose |
|---|---|
| JavaScript | Application logic and frontend development |
| HTML | Page structure |
| CSS | UI styling and responsive design |
| React | Frontend application |
| Vite | Frontend development and build tooling |
| Node.js | Backend runtime foundation |
| npm | Package management |
| Express | REST API foundation |
| TypeScript | Backend type-safe development |

### Planned

| Technology | Purpose |
|---|---|
| PostgreSQL | Persistent application database |
| Zustand | Lightweight application state management |
| React Query | Server/API state management |
| Jest | Testing |
| React Testing Library | Frontend testing |
| React Native | Employee mobile application |
| Camera APIs | Product scanning |
| Push Notifications | Expiry/task notifications |
| i18n | Multilingual interface |

---

## Project Structure

```text
FreshGuard-360
│
├── backend
│   ├── middleware
│   ├── routes
│   ├── utils
│   ├── db.js
│   ├── seed.js
│   └── server.ts
│
├── database
│   ├── schema.sql
│   └── seed.sql
│
├── docs
│   ├── API.md
│   ├── ARCHITECTURE.md
│   └── REVIEW-GUIDE.md
│
├── mobile
│   ├── README.md
│   └── src
│
├── web
│   ├── public
│   └── src
│       ├── components
│       ├── hooks
│       ├── pages
│       ├── services
│       ├── store
│       ├── types
│       ├── utils
│       ├── App.jsx
│       ├── index.css
│       └── main.jsx
│
├── .gitignore
└── README.md
```

---

## Frontend Modules

The current web application is organized around store operations.

### Dashboard

Provides a high-level view of:

- Inventory health
- Expiry exposure
- Priority products
- Actions required
- Stock versus expected demand
- Transfer opportunities
- Sustainability impact

### Inventory

Displays product-level information such as:

- Product
- Category
- Stock
- Price
- Expected demand
- Status

### Expiry Risk

Highlights products based on expiry risk and helps identify which products require attention first.

### Waste

Provides a place to monitor food-waste related information and recovery opportunities.

### Transfers

Represents potential stock movement between locations where inventory balancing could reduce waste.

---

## Risk Logic

The current prototype uses a simple rule-based approach rather than an AI/ML model.

Example:

```text
Expiry <= 0 and stock > 0
        → High Risk

Expiry <= 2 and stock >= 10
        → High Risk

Expiry <= 3
        → Medium Risk

Otherwise
        → Low Risk
```

Recommended actions are currently mapped as:

```text
High Risk
    → Discount

Medium Risk
    → Promote

Low Risk
    → Normal
```

The purpose of starting with rules is to make the decision logic simple, transparent, testable, and easy to modify.

A future version can incorporate historical demand and predictive models once reliable data is available.

---

## Development Approach

The project follows an incremental approach:

```text
Learn
  ↓
Build
  ↓
Integrate
  ↓
Test
  ↓
Demonstrate
```

FreshGuard 360 is being used as the practical project through which the concepts from the training are applied.

---

## Training Application

The project provides practical application of the training topics.

| Training Topic | Project Application |
|---|---|
| JavaScript | Application logic and data handling |
| ES6+ | Modern JavaScript syntax |
| HTML | Application structure |
| CSS | Dashboard design and responsive UI |
| React | Component-based frontend |
| JSX | React UI development |
| Props / State | Component data and UI behaviour |
| Hooks | React functionality |
| Vite | Frontend development environment |
| npm | Package management |
| Node.js | Backend foundation |
| TypeScript | Type-safe backend development |
| Express | REST API foundation |
| PostgreSQL | Planned persistent data layer |
| React Native | Planned employee mobile application |
| Testing | Planned validation and quality phase |

---

## Current Objective

The immediate objective is to move from a frontend prototype toward an integrated working system.

### Next Development Sequence

```text
Frontend
   ↓
Backend API Integration
   ↓
PostgreSQL
   ↓
Real Inventory Data
   ↓
Operational Workflows
   ↓
Testing
   ↓
React Native
   ↓
Mobile Features
   ↓
Final Integration
```

---

## Running the Project

### Frontend

Open a terminal in the project folder:

```bash
cd web
npm install
npm run dev
```

Then open:

```text
http://localhost:5173/
```

### Backend

Open another terminal:

```bash
cd backend
npm install
npm run dev
```

The backend runs on:

```text
http://localhost:5000
```

Health check:

```text
http://localhost:5000/api/health
```

---

## Project Status

**Current phase:** Frontend-focused prototype

**Completed:** React/Vite frontend implementation, dashboard workflow, UI modules, initial business logic, and backend foundation.

**Next:** API integration, PostgreSQL, persistent data, testing, mobile application, and final end-to-end integration.

This repository represents the current learning and implementation progress rather than a production-ready supermarket system.

---

## Disclaimer

FreshGuard 360 is an independent training/project prototype created to demonstrate software development learning and implementation.

It is not an internal Colruyt system and does not represent Colruyt's actual production architecture, data, processes, or technology stack.