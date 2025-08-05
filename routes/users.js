const router = require('express').Router();
const auth = require('../middleware/auth');
const checkRole = require('../middleware/role');
const { createUser } = require('../controllers/user.controller');

router.post('/', auth, checkRole(['Admin']), createUser);
module.exports = router;
