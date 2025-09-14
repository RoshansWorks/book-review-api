const db = require('../db');

// Create a book
exports.createBook = async (req, res) => {
  const { title, author, description, genre, publishedAt } = req.body;
  if (!title || !author) return res.status(400).json({ message: 'Title and author are required' });

  try {
    const result = await db.query(
      'INSERT INTO books(title,author,description,genre,published_at,created_by) VALUES($1,$2,$3,$4,$5,$6) RETURNING *',
      [title, author, description || null, genre || null, publishedAt || null, req.user.id]
    );
    res.status(201).json({ book: result.rows[0] });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

// Get books with pagination and filters
exports.getBooks = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = Math.min(parseInt(req.query.limit) || 10, 100);
    const offset = (page - 1) * limit;

    const filters = [];
    const values = [];
    let idx = 1;

    if (req.query.author) {
      filters.push(`lower(author) = lower($${idx})`);
      values.push(req.query.author);
      idx++;
    }
    if (req.query.genre) {
      filters.push(`genre = $${idx}`);
      values.push(req.query.genre);
      idx++;
    }

    const where = filters.length ? 'WHERE ' + filters.join(' AND ') : '';
    const totalRes = await db.query(`SELECT COUNT(*) FROM books ${where}`, values);
    const total = parseInt(totalRes.rows[0].count, 10);

    const q = `SELECT * FROM books ${where} ORDER BY created_at DESC LIMIT $${idx} OFFSET $${idx + 1}`;
    values.push(limit, offset);

    const rows = await db.query(q, values);
    res.json({
      meta: { total, page, limit, totalPages: Math.ceil(total / limit) },
      data: rows.rows,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

// Get book by ID with avg rating + reviews
exports.getBookById = async (req, res) => {
  const bookId = req.params.id;
  try {
    const bookRes = await db.query('SELECT * FROM books WHERE id=$1', [bookId]);
    if (!bookRes.rows.length) return res.status(404).json({ message: 'Book not found' });

    const book = bookRes.rows[0];
    const avgRes = await db.query(
      'SELECT COALESCE(AVG(rating),0) AS avg_rating, COUNT(*) as count FROM reviews WHERE book_id=$1',
      [bookId]
    );

    const reviewsPage = parseInt(req.query.rev_page) || 1;
    const revLimit = Math.min(parseInt(req.query.rev_limit) || 5, 100);
    const revOffset = (reviewsPage - 1) * revLimit;

    const revRes = await db.query(
      'SELECT r.id, r.rating, r.comment, r.user_id, r.created_at, u.name as user_name FROM reviews r JOIN users u ON u.id = r.user_id WHERE r.book_id=$1 ORDER BY r.created_at DESC LIMIT $2 OFFSET $3',
      [bookId, revLimit, revOffset]
    );

    res.json({
      book,
      rating: avgRes.rows[0],
      reviews: {
        meta: { page: reviewsPage, limit: revLimit },
        data: revRes.rows,
      },
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

// Search books
exports.searchBooks = async (req, res) => {
  const q = req.query.q || '';
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = Math.min(parseInt(req.query.limit) || 10, 100);
    const offset = (page - 1) * limit;

    const pattern = `%${q.toLowerCase()}%`;
    const rows = await db.query(
      'SELECT * FROM books WHERE lower(title) LIKE $1 OR lower(author) LIKE $1 ORDER BY created_at DESC LIMIT $2 OFFSET $3',
      [pattern, limit, offset]
    );

    res.json({ meta: { page, limit }, data: rows.rows });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

// Add review
exports.addReviewForBook = async (req, res) => {
  const bookId = req.params.id;
  const { rating, comment } = req.body;
  if (!rating) return res.status(400).json({ message: 'Rating is required' });

  try {
    const book = await db.query('SELECT id FROM books WHERE id=$1', [bookId]);
    if (!book.rows.length) return res.status(404).json({ message: 'Book not found' });

    const insert = await db.query(
      'INSERT INTO reviews(book_id,user_id,rating,comment) VALUES($1,$2,$3,$4) RETURNING *',
      [bookId, req.user.id, rating, comment || null]
    );

    res.status(201).json({ review: insert.rows[0] });
  } catch (err) {
    console.error(err);
    if (err.code === '23505') {
      return res.status(409).json({ message: 'You have already reviewed this book' });
    }
    res.status(500).json({ message: 'Server error' });
  }
};