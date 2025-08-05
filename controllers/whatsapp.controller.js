const Message = require('../models/message');
const { connectWhatsApp, getQR, getSock } = require('../services/Baileys');

exports.connect = async (req, res) => {
  const { sessionId } = req.body;
  if (!sessionId) return res.status(400).json({ message: 'sessionId is required' });

  try {
    await connectWhatsApp(sessionId);
    setTimeout(() => {
      const qr = getQR(sessionId);
      qr
        ? res.json({ sessionId, qr })
        : res.status(202).json({ message: 'QR still generating, retry in 2s' });
    }, 2000);
  } catch (err) {
    console.log(err)
    res.status(500).json({ error: err.message });
  }
};

exports.sendMessage = async (req, res) => {
  const { sessionId, phone, message } = req.body;
  const sock = getSock(sessionId);

  if (!sock) return res.status(400).json({ message: 'Session not connected' });

  try {
    const jid = `${phone}@s.whatsapp.net`;
    await sock.sendMessage(jid, { text: message });

    // Save message to DB
    await Message.create({
      tenantId: req.user.tenantId,
      userId: req.user.userId,
      sessionId,
      to: phone,
      message,
    });

    res.json({ success: true, message: 'Message sent' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.listDevices = async (req, res) => {
  const tenantPrefix = `${req.user.tenantId}-`;
  const connectedSessions = Object.keys(require('../services/Baileys').sessions || {});
  const tenantSessions = connectedSessions.filter((id) => id.startsWith(tenantPrefix));
  res.json({ devices: tenantSessions });
};
