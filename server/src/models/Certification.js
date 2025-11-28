const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const CertificationSchema = new Schema({
  title: String,
  body: String,
  issued_by: String,
  valid_until: Date,
  created_at: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Certification', CertificationSchema);
