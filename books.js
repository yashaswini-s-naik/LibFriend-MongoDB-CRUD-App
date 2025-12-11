const express = require('express');
const router = express.Router();
const Book = require('../models/Book');
const { auth, requireRole } = require('../middleware/auth');

// Create book (librarian only)
router.post('/', auth, requireRole('librarian'), async (req, res) => {
  try {
    const data = req.body;
    const book = new Book({ ...data, createdBy: req.user._id });
    await book.save();
    res.json(book);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

// Read all books (search optional)
router.get('/', async (req, res) => {
  try {
    const { search } = req.query;
    const q = {};
    if (search) {
      const rx = new RegExp(search, 'i');
      q.$or = [{ title: rx }, { author: rx }, { isbn: rx }, { description: rx }];
    }
    const books = await Book.find(q).sort({ createdAt: -1 });
    res.json(books);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

// Read single book
router.get('/:id', async (req, res) => {
  try {
    const book = await Book.findById(req.params.id);
    if (!book) return res.status(404).json({ message: 'Book not found' });
    res.json(book);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

// Update book (librarian only)
router.put('/:id', auth, requireRole('librarian'), async (req, res) => {
  try {
    const book = await Book.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!book) return res.status(404).json({ message: 'Book not found' });
    res.json(book);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

// Delete book (librarian only)
router.delete('/:id', auth, requireRole('librarian'), async (req, res) => {
  try {
    const book = await Book.findByIdAndDelete(req.params.id);
    if (!book) return res.status(404).json({ message: 'Book not found' });
    res.json({ message: 'Book deleted' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
