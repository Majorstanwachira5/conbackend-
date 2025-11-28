const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const ContentSchema = new Schema({
  title: String,
  slug: { type: String, index: true },
  body: String,
  status: { type: String, enum: ['draft','published'], default: 'draft' },
  updated_at: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Content', ContentSchema);
