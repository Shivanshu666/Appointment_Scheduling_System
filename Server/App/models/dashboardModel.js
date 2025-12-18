const mongoose = require('mongoose');

const appointmentDashboardSchema = new mongoose.Schema({
  name: String,
  date: String,
  time: String,
  status: String,
});

module.exports = mongoose.model('Dashboard', appointmentDashboardSchema);
