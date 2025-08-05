const router = require('express').Router();
const { registerTenant } = require('../controllers/tenant.controller');

router.post('/register', registerTenant);
module.exports = router;
