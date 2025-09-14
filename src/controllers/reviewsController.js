const db = require('../db');

// Update review
exports.updateReview = async (req, res) => {
  const reviewId = req.params.id;
  const { rating, comment } = req.body;

  try {
    const r = await db.query('SELECT * FROM reviews WHERE id=$1', [reviewId]);
    if (!r.rows.length) return res.status(404).json({ message: 'Review not found' });

    const review = r.rows[0];
    if (review.user_id !== req.user.id) return res.status(403).json({ message: 'Forbidden' });

    const updated = await db.query(
      'UPDATE reviews SET rating=$1, comment=$2, updated_at=now() WHERE id=$3 RETURNING *',
      [rating || review.rating, comment || review.comment, reviewId]
    );

    res.json({ review: updated.rows[0] });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

// Delete review
exports.deleteReview = async (req, res) => {
  const reviewId = req.params.id;

  try {
    const r = await db.query('SELECT * FROM reviews WHERE id=$1', [reviewId]);
    if (!r.rows.length) return res.status(404).json({ message: 'Review not found' });

    const review = r.rows[0];
    if (review.user_id !== req.user.id) return res.status(403).json({ message: 'Forbidden' });

    await db.query('DELETE FROM reviews WHERE id=$1', [reviewId]);
    res.json({ message: 'Deleted' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};