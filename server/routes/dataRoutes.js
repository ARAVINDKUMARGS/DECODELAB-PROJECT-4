const express = require('express');
const { getData, createData, updateData, deleteData } = require('../controllers/dataController');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

router.route('/').get(protect, getData).post(protect, createData);
router.route('/:id').put(protect, updateData).delete(protect, deleteData);

module.exports = router;
