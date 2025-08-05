const router = require('express').Router();
const auth = require('../middleware/auth');
const checkRole = require('../middleware/role');
const {
  connect,
  sendMessage,
  listDevices,
} = require('../controllers/whatsapp.controller');

router.post('/devices', auth, checkRole(['Admin', 'Editor']), connect);
router.get('/devices', auth, listDevices);
router.post('/send', auth, checkRole(['Admin', 'Editor']), sendMessage);

module.exports = router;
