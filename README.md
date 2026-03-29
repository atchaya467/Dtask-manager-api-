# Task Manager REST API

A scalable, well-structured, and robust Task Management REST API built with **Node.js, Express, TypeScript, and Prisma ORM**.

This API manages simple tasks with pagination, validation, and comprehensive error handling.

##  Features
- **CRUD Operations**: Complete Create, Read, Update, and Delete actions for tasks.
- **Robust Database**: Features a SQLite database managed beautifully by **Prisma ORM**.
- **Input Validation**: Hardened endpoints protected by **Zod** schema validation.
- **Pagination**: The `GET /tasks` endpoint supports `page` and `limit` query parameters.
- **Global Error Handling**: Prevents the server from crashing on errors and returns standardized JSON responses.

---

##  Tech Stack
- **Node.js** & **Express** framework
- **TypeScript** (Strong typing)
- **Prisma** (Modern ORM)
- **SQLite** (Zero-setup embedded database)
- **Zod** (Input validation)
- **Docker** (Containerization)

---

##  Step-by-Step Setup Instructions

### 1. Prerequisites
Make sure you have Node.js (v18+) and npm installed.

### 2. Install Dependencies
Clone the repository, then navigate to the project directory and run:

```bash
npm install
```

### 3. Setup the Database
This application uses SQLite, so there's no need to install PostgreSQL or MongoDB! Just run the Prisma migrations to initialize the database:

```bash
npx prisma db push
npx prisma generate
```

### 4. Run the API (Development Mode)
Start the local Express development server:

```bash
npm run dev
```

The API will run on `http://localhost:3000`.

---

##  Running via Docker

Don't want to install Node.js? Run the API perfectly using Docker:

```bash
docker build -t task-manager-api .
docker run -p 3000:3000 task-manager-api
```

---

##  Postman Collection

A Postman collection named `Task-Manager-API.postman_collection.json` is included in the repository. 
You can import it directly into Postman to instantly test all endpoints!

---

##  API Endpoints

### 1. Create a Task
- **POST** `/tasks`
- **Body:**
  ```json
  {
    "title": "Complete Backend Assignment",
    "description": "Build the Task Management API with TypeScript",
    "status": "pending"
  }
  ```

### 2. Get All Tasks
- **GET** `/tasks`
- **Query Params:** `?page=1&limit=5`
- Returns a paginated list of tasks along with metadata.

### 3. Get Task By ID
- **GET** `/tasks/:id`

### 4. Update Task
- **PATCH** `/tasks/:id`
- **Body:**
  ```json
  {
    "status": "in-progress"
  }
  ```

### 5. Delete Task
- **DELETE** `/tasks/:id`
