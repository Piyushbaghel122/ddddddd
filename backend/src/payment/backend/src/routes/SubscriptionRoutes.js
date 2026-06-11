const express = require("express");
const {
  createSubscription,
  verifySubscription,
  getUserSubscriptions,
  getCurrentSubscription,
  getSubscriptionById,
  cancelSubscription,
} = require("../controller/subcription.Controller");

const router = express.Router();

router.post("/", createSubscription);
router.post("/verify", verifySubscription);
router.get("/user/:userId/current", getCurrentSubscription);
router.get("/user/:userId", getUserSubscriptions);
router.get("/:id", getSubscriptionById);
router.post("/:id/cancel", cancelSubscription);

module.exports = router;
