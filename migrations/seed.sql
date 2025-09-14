-- Seed data for Book Review API
-- Create 2 users, 3 books, and 3 reviews

INSERT INTO users (name, email, password)
VALUES
('Test User One','user1@example.com','$2b$10$w0...'), -- replace with real hashed password or run signup
('Test User Two','user2@example.com','$2b$10$w0...');

-- Books
INSERT INTO books (title, author, description, genre, published_at, created_by)
VALUES
('The Alchemist','Paulo Coelho','A journey of a shepherd boy.','Fiction','1988-01-01',1),
('Atomic Habits','James Clear','Tiny changes, remarkable results.','Self-help','2018-10-16',1),
('Clean Code','Robert C. Martin','A handbook of agile software craftsmanship.','Programming','2008-08-01',2);

-- Sample reviews
INSERT INTO reviews (book_id, user_id, rating, comment)
VALUES
(1, 1, 5, 'Loved this book — very inspiring.'),
(2, 1, 4, 'Great practical tips.'),
(3, 2, 5, 'Must-read for developers.');
