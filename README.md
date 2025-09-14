📚 Book Review API

A RESTful API built with Node.js, Express, PostgreSQL, and JWT Authentication.
This project allows users to register, login, add books, write reviews, update reviews, and search books.

⸻

✨ Features
	•	🔐 Authentication with JWT (Signup & Login)
	•	📘 Books Management
	•	Add new books (authenticated users only)
	•	List all books (with pagination + filters by author & genre)
	•	Get single book details with average rating & paginated reviews
	•	⭐ Reviews
	•	Submit a review (only one review per user per book)
	•	Update or delete your own review
	•	🔍 Search
	•	Search books by title or author (case-insensitive & partial matches)

⸻

🛠️ Tech Stack
	•	Backend: Node.js, Express.js
	•	Database: PostgreSQL
	•	Authentication: JSON Web Token (JWT)
	•	Password Security: bcrypt

⸻

📂 Project Structure

book-review-api/
├── src/
│   ├── app.js              # Entry point
│   ├── db.js               # Database connection
│   ├── controllers/        # Controllers (auth, books, reviews)
│   ├── routes/             # Routes (authRoutes, booksRoutes, reviewsRoutes)
│   ├── middlewares/        # Auth middleware
│   └── migrations/         # schema.sql
├── .env                    # Environment variables
├── package.json
└── README.md


⸻

⚙️ Setup Instructions

1️⃣ Clone Repository

git clone https://github.com/your-username/book-review-api.git
cd book-review-api

2️⃣ Install Dependencies

npm install

3️⃣ Configure Environment Variables

Create a .env file in root:

PORT=5001
DATABASE_URL=postgresql://bookuser:bookpass@localhost:5432/bookdb
JWT_SECRET=supersecretkey
BCRYPT_SALT_ROUNDS=10

4️⃣ Setup Database

Open PostgreSQL terminal and run:

CREATE USER bookuser WITH PASSWORD 'bookpass';
CREATE DATABASE bookdb OWNER bookuser;
GRANT ALL PRIVILEGES ON DATABASE bookdb TO bookuser;

\c bookdb
\i migrations/schema.sql

5️⃣ Run the Server

npm run dev

Server runs on 👉 http://localhost:5001

⸻

🔑 API Endpoints

Auth
	•	POST /api/auth/signup → Register user
	•	POST /api/auth/login → Login & get JWT token

Books
	•	POST /api/books → Add book (auth required)
	•	GET /api/books?page=1&limit=10&author=xyz&genre=abc → List books with filters
	•	GET /api/books/:id → Get book details (with avg rating & reviews)
	•	GET /api/books/search?q=alchemist → Search books

Reviews
	•	POST /api/books/:id/reviews → Add review (auth required)
	•	PUT /api/reviews/:id → Update own review
	•	DELETE /api/reviews/:id → Delete own review

⸻

🧪 Example Usage (Postman / Curl)

Signup

POST /api/auth/signup
Content-Type: application/json

{
  "name": "Roshan",
  "email": "roshan@test.com",
  "password": "123456"
}

Login

POST /api/auth/login
Content-Type: application/json

{
  "email": "roshan@test.com",
  "password": "123456"
}

Response:

{ "token": "your-jwt-token" }

Add Book (Authenticated)

POST /api/books
Authorization: Bearer <JWT_TOKEN>
Content-Type: application/json

{
  "title": "The Alchemist",
  "author": "Paulo Coelho",
  "genre": "Fiction"
}

Add Review (Authenticated)

POST /api/books/1/reviews
Authorization: Bearer <JWT_TOKEN>
Content-Type: application/json

{
  "rating": 5,
  "comment": "Loved this book!"
}


⸻

🗄️ Database Schema

Users

id	name	email	password	created_at


Books

| id | title | author | description | genre | published_at | created_by | created_at |

Reviews

| id | book_id | user_id | rating | comment | created_at | updated_at |

⸻

📝 Assumptions & Decisions
	•	One user can review a book only once (enforced by unique constraint).
	•	JWT expiration set to 7 days.
	•	Pagination defaults: 10 items per page (max 100).

## 🧪 Testing with Postman
- Import the provided `Book Review API.postman_collection.json` into Postman.
- Replace the `{{token}}` variable with the JWT token you receive after login.
- Run the requests in sequence:
  1. Signup
  2. Login (copy the token)
  3. Add Book
  4. Add Review
  5. Update/Delete Review

