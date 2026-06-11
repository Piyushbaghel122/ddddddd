const path = require("path");

require("dotenv").config({ path: path.join(__dirname, ".env") });

const express = require("express");
const cors = require("cors");
const conntionDB = require("./src/config/mongodb");
const paymentRoutes = require("./src/routes/PaymentRoutes");
const subscriptionRoutes = require("./src/routes/SubscriptionRoutes");

const PORT = process.env.PORT || 3001;

const app = express();
const configuredOrigins = (process.env.FRONTEND_URL || "")
  .split(",")
  .map((origin) => origin.trim())
  .filter(Boolean);

function isAllowedOrigin(origin) {
  if (!origin) {
    return true;
  }

  if (configuredOrigins.includes(origin)) {
    return true;
  }

  return /^http:\/\/localhost:\d+$/.test(origin);
}

app.use(
  cors({
    origin(origin, callback) {
      if (isAllowedOrigin(origin)) {
        callback(null, true);
        return;
      }

      callback(new Error(`CORS blocked origin: ${origin}`));
    },
    credentials: true,
  })
);
app.use(express.json());

app.use("/api/payments", paymentRoutes);
app.use("/api/subscriptions", subscriptionRoutes);

async function startServer() {
  try {
    app.listen(PORT, () => {
      console.log(`Payment server running at http://localhost:${PORT}`);
    });

    await conntionDB();
  } catch (error) {
    console.error("Failed to start payment server:", error);
    process.exit(1);
  }
}

startServer();
