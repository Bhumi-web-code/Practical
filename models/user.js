const mongoose = require('mongoose');
// const bcrypt = require('bcryptjs');

const userSchema = new mongoose.Schema({
  tenantId: { type: String, required: true, index: true },
  username: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  group: { type: String, enum: ['Admin', 'Editor', 'Viewer'], default: 'Viewer' },
});

// userSchema.pre('save', async function (next) {
//   if (!this.isModified('password')) return next();
//   this.password = await bcrypt.hash(this.password, 10);
//   next();
// });

// userSchema.methods.comparePassword = function (inputPassword) {
//   return bcrypt.compare(inputPassword, this.password);
// };

module.exports = mongoose.model('User', userSchema);
