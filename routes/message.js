const router = require('express').Router();
const auth = require('../middleware/auth');
const Message = require('../models/message');

router.get('/', auth, async (req, res) => {
  try {
    const messages = await Message.find({ tenantId: req.user.tenantId })
      .sort({ timestamp: -1 });
    res.json(messages);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
