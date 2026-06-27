const Book = require('../models/Book');
const Issue = require('../models/Issue');

exports.getDashboard = async (req, res) => {
  try {
    const totalBooks = await Book.countDocuments();

    const availableAgg = await Book.aggregate([
      { $group: { _id: null, total: { $sum: '$available' } } }
    ]);

    const issuedBooks = await Issue.countDocuments({ status: 'Issued' });

    const returnedToday = await Issue.countDocuments({
      status: 'Returned',
      updatedAt: { $gte: new Date(new Date().setHours(0, 0, 0, 0)) }
    });

    const studentAgg = await Issue.aggregate([
      { $group: { _id: '$studentId' } },
      { $count: 'total' }
    ]);

    res.json({
      totalBooks,
      availableBooks: availableAgg[0]?.total || 0,
      issuedBooks,
      returnedToday,
      totalStudents: studentAgg[0]?.total || 0
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};