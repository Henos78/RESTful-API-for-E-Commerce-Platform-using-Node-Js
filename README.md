# 🛒 E-Commerce REST API

A lightweight **E-Commerce REST API** built with **Node.js** and **Express**, using local **JSON 
files** for storage.  
The API supports **JWT authentication**, **role-based access control**, **product management**, and 
**order handling** — without requiring a database.

---

## 🚀 Features

✅ User registration and login with JWT authentication  
✅ Role-based access (Admin / User / Public)  
✅ Product CRUD (Create, Read, Update, Delete)  
✅ Product search and pagination  
✅ Order creation and user order history  
✅ JSON-based local storage (no database required)  
✅ Organized folder structure (MVC pattern)  
✅ Middleware-based authentication and authorization  
✅ Clean and descriptive API documentation in Markdown + Postman  

---

## 🧰 Tech Stack

- **Node.js** – runtime
- **Express.js** – web framework
- **bcryptjs** – password hashing
- **jsonwebtoken (JWT)** – authentication
- **morgan** – request logging
- **uuid** – unique IDs for users, products, and orders
- **dotenv** – environment variable management
- **fs** (native) – JSON file-based storage
- **nodemon** (dev dependency) – auto-restarts server during development

---

## 📦 Dependencies

| Package | Purpose |
|----------|----------|
| `express` | Core web server framework |
| `bcryptjs` | Hashing user passwords |
| `jsonwebtoken` | Signing and verifying JWT tokens |
| `morgan` | HTTP request logging |
| `uuid` | Generating unique IDs |
| `dotenv` | Environment configuration |
| `fs` | File system operations (for JSON DB) |
| `nodemon` (dev) | Auto-reload for development |

---

## API Documentation
Here is a link to an API Documentation on Postman [API Documenation](https://documenter.getpostman.com/view/49957615/2sB3WvLcwg)

## Setup (Local)
1. Clone:

`git clone https://github.com/henos78/RESTful-API-for-E-Commerce-Platform-using-Node-Js.git`

`
cd RESTful-API-for-E-Commerce-Platform-using-Node-Js
`
1

2. Install dependencies:
`
npm install
`

3. Create `.env`:

 open .env and set JWT_SECRET

4. Run server:
`
npm run dev
`

API Base URL: \`http://localhost:4000\`

## Environment variables
- \`PORT\` — server port (default 4000)
- \`JWT_SECRET\` — add your own secert for sigining JWTs
| Variable     | Description                   | Example       |
| ------------ | ----------------------------- | ------------- |
| `PORT`       | Server port                   | `4000`        |
| `JWT_SECRET` | Secret key for signing tokens | `mysecret123` |

## 🔑 Authentication & Roles
| Role     | Description           | Permissions          |
| -------- | --------------------- | -------------------- |
| `Public` | Unauthenticated users | View products        |
| `User`   | Registered users      | View + create orders |
| `Admin`  | Elevated role         | Manage all products  |

## 🧪 Example Requests
Register

`POST /auth/register`

`
{
  "username": "John",
  "email": "user@test.com",
  "password": "user123"
}
`

Login

`POST /auth/login`

`{
  "email": "user@test.com",
  "password": "user123"
}`


Response

`
{
  "success": true,
  "token": "<JWT_TOKEN>"
}
`
## 💻 Development Scripts
| Script        | Description                    |
| ------------- | ------------------------------ |
| `npm start`   | Run the app normally           |
| `npm run dev` | Run with nodemon (auto-reload) |

## 🧑‍💻 Contributors

### Henos Fikru 

## License
MIT


