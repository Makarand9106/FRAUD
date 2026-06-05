const express = require('express');
const router = express.Router();
const { getUsers, getUserById, updateUser } = require('../controllers/userController');

router.get('/', getUsers);
router.get('/:id', getUserById);
router.patch('/:id', updateUser);

module.exports = router;
