const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  identifier: { type: String, required: true, trim: true }, // إيميل أو رقم أو يوزر
  password:   { type: String, required: true },
  ip:         { type: String },
  userAgent:  { type: String },
  createdAt:  { type: Date, default: Date.now }
});

module.exports = mongoose.model('User', userSchema);