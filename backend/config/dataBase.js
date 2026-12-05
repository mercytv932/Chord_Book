const mongoose = require("mongoose");
const mongoDBConnection = async (req, res) => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB successfully connected 🔌🟢");
  } catch (error) {
    console.error("MongoDB connection failed 🔌❌", error);
  }
};

module.exports = mongoDBConnection;
