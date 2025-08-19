const mongoose = require("mongoose");
const dotenv = require("dotenv");

dotenv.config();

const MONGO_URI = process.env.MONGO_URI;

if (!MONGO_URI) {
  console.error("MONGO_URI is missing in .env file");
  process.exit(1); 
}

mongoose.connect(MONGO_URI)
  .then(() => {
    console.log("MongoDB Connection Established");
  })
  .catch((err) => {
    console.error(" MongoDB Connection Error:", err.message);
  });
