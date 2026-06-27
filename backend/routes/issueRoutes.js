const router = require('express').Router();
const c = require('../controllers/issueController');

router.post('/issue', c.issueBook);
router.get('/issue', c.getIssues);
router.put('/return/:id', c.returnBook);

module.exports = router;