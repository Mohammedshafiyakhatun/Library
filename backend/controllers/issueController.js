const Book = require('../models/Book');
const Issue = require('../models/Issue');

exports.issueBook = async (req, res) => {
  try {
    const book = await Book.findOne({ title: req.body.bookTitle });
    if (!book || book.available <= 0) return res.status(400).json({ message: 'Book not available' });

    book.available -= 1;
    await book.save();

    const issue = await Issue.create(req.body);
    res.status(201).json({ message: 'Book issued successfully', issue });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

exports.getIssues = async (req, res) => {
  try {
    const issues = await Issue.find().sort({ createdAt: -1 });
    res.json(issues);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.returnBook = async (req, res) => {
  try {
    const issue = await Issue.findById(req.params.id);
    if (!issue) return res.status(404).json({ message: 'Issue record not found' });
    if (issue.status === 'Returned') return res.status(400).json({ message: 'Book already returned' });

    const book = await Book.findOne({ title: issue.bookTitle });
    if (book) {
      book.available += 1;
      await book.save();
    }

    issue.status = 'Returned';
    issue.returnDate = new Date();
    await issue.save();

    res.json({ message: 'Book returned successfully', issue });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};