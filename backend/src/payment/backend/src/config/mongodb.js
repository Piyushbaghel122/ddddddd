const mongoose = require("mongoose");

module.exports = async function connectionDB() {
  const mongoUri =
    process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/payment";

  try {
    await mongoose.connect(mongoUri, { serverSelectionTimeoutMS: 3000 });
    console.log("Payment database connected");
  } catch {
    console.log("Payment database unavailable. Retrying in 5 seconds...");
    setTimeout(() => {
      void connectionDB();
    }, 5000);
  }
};
