const router = require('express').Router();
const auth = require('../middleware/authMiddleware');
const { createBroadcast } = require('../controllers/broadcastController');

router.post('/create', auth, createBroadcast);

module.exports = router;
