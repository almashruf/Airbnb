const express = require("express");
const router = express.Router();
const Property = require("../models/Property.js");

// GET all properties with optional filters
router.get("/", async (req, res) => {
  try {
    const { location, minPrice, maxPrice, guests } = req.query;
    const filters = {};

    if (location) filters.location = { $regex: location, $options: "i" };
    if (minPrice) filters.price = { ...filters.price, $gte: Number(minPrice) };
    if (maxPrice) filters.price = { ...filters.price, $lte: Number(maxPrice) };
    if (guests) filters.guests = { $gte: Number(guests) };

    const properties = await Property.find(filters).limit(100);
    res.json(properties);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
