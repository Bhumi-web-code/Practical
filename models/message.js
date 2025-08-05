const mongoose = require('mongoose');

const messageSchema = new mongoose.Schema({
  tenantId: { type: String, required: true, index: true },
  sessionId: { type: String },
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  to: { type: String },
  message: { type: String },
  timestamp: { type: Date, default: Date.now },
});

module.exports = mongoose.model('Message', messageSchema);
