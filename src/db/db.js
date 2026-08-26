const mongoose = require("mongoose");

async function connectToDB() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB connected successfully");
  } catch (err) {
    console.error("MongoDB Connection Error:", err);
    process.exit(1);
  }
}

mongoose.connection.once("open", () => {
  console.log("Connected to DB:", mongoose.connection.name);
});

module.exports = connectToDB;