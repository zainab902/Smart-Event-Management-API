const express = require('express');
const router = express.Router();
const { createEvent, getEvents } = require('../controllers/eventController');
const { protect } = require('../middleware/authMiddleware');

router.post('/', protect, createEvent); // Only logged-in users
router.get('/', getEvents); // Anyone can see events

module.exports = router;