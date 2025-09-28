require("dotenv").config();
const mongoose = require("mongoose");
const { allProperties } = require("./dummy-data"); // import JS version
const Property = require("./models/Property");

mongoose
  .connect(process.env.MONGO_URI)
  .then(async () => {
    console.log("MongoDB connected");

    // Clear previous data
    await Property.deleteMany({});

    // Insert dummy data
    await Property.insertMany(allProperties);

    console.log("Database seeded successfully!");
    process.exit();
  })
  .catch((err) => {
    console.error("Database connection error:", err);
    process.exit(1);
  });
