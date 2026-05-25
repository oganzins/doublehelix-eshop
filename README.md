# Demo eShop

This repository is a **demo project** for showcasing our AI-assisted development framework (Spec-Driven Development). It is not a real product, has no live transactions, and is not deployed anywhere.

The codebase simulates a **consumer electronics eShop** — a portal selling Laptops, Phones, Tablets, and Accessories. The domain is deliberately realistic and familiar so that AI-assisted development demos can be run on tasks that feel like real product work.

## Getting Started

### Prerequisites

- Java 21 JDK
- Node.js 20+

### Running Locally

```bash
# Backend
cd backend/java
./gradlew bootRun

# Frontend (in a separate terminal)
cd frontend
npm install
npm run dev
```

The backend API will be available at `http://localhost:8080`, with Swagger UI at `http://localhost:8080/swagger-ui.html`.  
The frontend will be available at `http://localhost:5173`.

### Demo Users

Three demo users are seeded automatically — **any password works**:

| Username | Email            |
|----------|------------------|
| `alice`  | alice@demo.com   |
| `bob`    | bob@demo.com     |
| `carol`  | carol@demo.com   |

Log in with any username above and any password (e.g. `password`). See [`docs/demo-guide.md`](docs/demo-guide.md) for a full walkthrough.

## Build and Test

```bash
# Backend tests
cd backend/java
./gradlew test

# Frontend tests
cd frontend
npm test
```

## Project Structure

```
/
├── backend/java/   # Java 21 / Spring Boot 3 Web API
├── frontend/       # React 18 + TypeScript SPA
└── data/           # JSON file storage (gitignored; reset by deleting the folder)
└── data/           # JSON file storage (gitignored; reset by deleting the folder)
└── data/           # JSON file storage (gitignored; reset by deleting the folder)
└── data/           # JSON file storage (gitignored; reset by deleting the folder)
```