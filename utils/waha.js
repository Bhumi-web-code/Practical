const axios = require('axios');
const WAHA_BASE_URL = process.env.WAHA_BASE_URL || 'http://localhost:5001';

exports.createSession = async (sessionName) => {
  return axios.post(`${WAHA_BASE_URL}/api/${sessionName}/start`);
};

exports.getQrCode = async (sessionName) => {
  return axios.get(`${WAHA_BASE_URL}/api/${sessionName}/qr`);
};

exports.sendMessage = async (sessionName, phone, message) => {
  return axios.post(`${WAHA_BASE_URL}/api/${sessionName}/sendText`, {
    chatId: `${phone}@c.us`,
    text: message,
  });
};

exports.getSessions = async () => {
  return axios.get(`${WAHA_BASE_URL}/api/sessions`);
};
