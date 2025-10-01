const mongoose = require('mongoose');

const broadcastSchema = new mongoose.Schema({
  createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  hospitalAddress: String,
  hospitalLocation: { type: [Number], default: [0, 0] }, // [lng, lat]
  message: String,
  name: String,
  contact: String,
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Broadcast', broadcastSchema);
