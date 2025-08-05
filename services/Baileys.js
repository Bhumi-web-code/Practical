const {
  default: makeWASocket,
  useSingleFileAuthState,
  DisconnectReason
} = require('@whiskeysockets/baileys');

const qrcode = require('qrcode');
const path = require('path');
const fs = require('fs');

const sessions = {}; // In-memory

function getSessionPath(sessionId) {
  return path.join(__dirname, `../sessions/${sessionId}.json`);
}

exports.connectWhatsApp = async (sessionId) => {
  const sessionPath = getSessionPath(sessionId);
  const { state, saveState } = useSingleFileAuthState(sessionPath);

  const sock = makeWASocket({
    auth: state,
    printQRInTerminal: false,
  });

  sessions[sessionId] = { sock };

  sock.ev.on('creds.update', saveState);

  sock.ev.on('connection.update', async (update) => {
    const { connection, qr } = update;

    if (qr) {
      const qrImage = await qrcode.toDataURL(qr);
      sessions[sessionId].qr = qrImage;
      console.log(`[${sessionId}] QR generated ✅`);
    }

    if (connection === 'open') {
      console.log(`[${sessionId}] connected ✅`);
    }

    if (connection === 'close') {
      console.log(`[${sessionId}] disconnected ❌`);
    }
  });

  return sock;
};

exports.getQR = (sessionId) => sessions[sessionId]?.qr || null;
exports.getSock = (sessionId) => sessions[sessionId]?.sock || null;
exports.sessions = sessions;
