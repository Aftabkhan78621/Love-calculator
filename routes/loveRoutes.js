const express = require('express');
const router = express.Router();
const Love = require("../models/Schema");

// Create love entry
router.post('/', async (req, res) => {
    const { male, female } = req.body;
    if (!male || !female) return res.status(400).json({ message: "Both names required" });

    const combination = male + female;
    let sum = 0;
    for (let i = 0; i < combination.length; i++) {
        sum += combination.charCodeAt(i);
    }
    const percentage = sum % 101;

    try {
        const newEntry = new Love({ male, female, percentage });
        await newEntry.save();
        res.json({ male, female, percentage });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Server Error" });
    }
});

// Get history
router.get("/history", async (req, res) => {
    try {
        const history = await Love.find().sort({ date: -1 });
        res.json(history);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Server Error" });
    }
});

module.exports = router;
