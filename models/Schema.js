const mongoose = require('mongoose');

const LoveSchema = new mongoose.Schema({
    male: { type: String, required: true },
    female: { type: String, required: true },
    percentage: { type: Number, required: true },
    date: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Love", LoveSchema);
