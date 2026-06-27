const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('✅ MongoDB connected');
    
    // Seed dummy books if collection is empty
    const Book = require('../models/Book');
    const count = await Book.countDocuments();
    if (count === 0) {
      console.log('📚 Seeding dummy books...');
      const dummyBooks = [
        {
          title: 'The Great Gatsby',
          author: 'F. Scott Fitzgerald',
          category: 'Fiction',
          isbn: '978-0743273565',
          year: 1925,
          quantity: 5,
          available: 5
        },
        {
          title: 'To Kill a Mockingbird',
          author: 'Harper Lee',
          category: 'Fiction',
          isbn: '978-0061120084',
          year: 1960,
          quantity: 4,
          available: 4
        },
        {
          title: '1984',
          author: 'George Orwell',
          category: 'Fiction',
          isbn: '978-0451526342',
          year: 1949,
          quantity: 6,
          available: 3
        },
        {
          title: 'Pride and Prejudice',
          author: 'Jane Austen',
          category: 'Romance',
          isbn: '978-0141439518',
          year: 1813,
          quantity: 5,
          available: 5
        },
        {
          title: 'The Catcher in the Rye',
          author: 'J.D. Salinger',
          category: 'Fiction',
          isbn: '978-0316769174',
          year: 1951,
          quantity: 3,
          available: 2
        },
        {
          title: 'Sapiens',
          author: 'Yuval Noah Harari',
          category: 'Non-Fiction',
          isbn: '978-0062316097',
          year: 2011,
          quantity: 7,
          available: 7
        },
        {
          title: 'Atomic Habits',
          author: 'James Clear',
          category: 'Self-Help',
          isbn: '978-0735211292',
          year: 2018,
          quantity: 8,
          available: 4
        },
        {
          title: 'The Hobbit',
          author: 'J.R.R. Tolkien',
          category: 'Fantasy',
          isbn: '978-0547928227',
          year: 1937,
          quantity: 6,
          available: 6
        },
        {
          title: 'Dune',
          author: 'Frank Herbert',
          category: 'Science Fiction',
          isbn: '978-0441172719',
          year: 1965,
          quantity: 5,
          available: 3
        },
        {
          title: 'The Art of Computer Programming',
          author: 'Donald E. Knuth',
          category: 'Technology',
          isbn: '978-0201896831',
          year: 1968,
          quantity: 2,
          available: 1
        }
      ];
      await Book.insertMany(dummyBooks);
      console.log('✅ Dummy books added successfully');
    }
  } catch (err) {
    console.error('❌ MongoDB Connection Error:', err.message);
    process.exit(1);
  }
};

module.exports = connectDB;