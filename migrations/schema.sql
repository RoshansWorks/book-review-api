-- PostgreSQL schema for Book Review API

CREATE TABLE IF NOT EXISTS users (
  id SERIAL PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT NOT NULL UNIQUE,
  password TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT now()
);

CREATE TABLE IF NOT EXISTS books (
  id SERIAL PRIMARY KEY,
  title TEXT NOT NULL,
  author TEXT NOT NULL,
  description TEXT,
  genre TEXT,
  published_at DATE,
  created_by INTEGER REFERENCES users(id),
  created_at TIMESTAMP DEFAULT now()
);

CREATE TABLE IF NOT EXISTS reviews (
  id SERIAL PRIMARY KEY,
  book_id INTEGER REFERENCES books(id) ON DELETE CASCADE,
  user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
  rating INTEGER NOT NULL CHECK (rating >=1 AND rating <=5),
  comment TEXT,
  created_at TIMESTAMP DEFAULT now(),
  updated_at TIMESTAMP DEFAULT now()
);

-- One review per user per book
CREATE UNIQUE INDEX IF NOT EXISTS uniq_review_per_user_book ON reviews(book_id, user_id);

-- Indexes to optimize queries
CREATE INDEX IF NOT EXISTS idx_books_title ON books(lower(title));
CREATE INDEX IF NOT EXISTS idx_books_author ON books(lower(author));
CREATE INDEX IF NOT EXISTS idx_books_genre ON books(genre);
