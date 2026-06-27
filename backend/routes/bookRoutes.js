const router = require('express').Router();
const c = require('../controllers/bookController');

router.post('/', c.addBook);
router.get('/', c.getBooks);
router.get('/:id', c.getBook);
router.put('/:id', c.updateBook);
router.delete('/:id', c.deleteBook);

module.exports = router;