const crypto = require("crypto");
const razorpay = require("../utils/razorpay");
const Payment = require("../model/payment.mod");
const mongoose = require("mongoose");

const PRICING_PLANS = [
  {
    id: "individual",
    name: "Individual",
    amount: 0,
    currency: "INR",
    interval: "forever",
    features: [
      "Access to free courses",
      "Community support",
      "Basic progress tracking",
      "Public leaderboard",
    ],
  },
  {
    id: "pro",
    name: "Pro Plan",
    amount: 1499,
    currency: "INR",
    interval: "month",
    features: [
      "Access to all standard courses",
      "Certificates on completion",
      "Advanced progress tracking",
      "Priority email support",
    ],
  },
  {
    id: "pro-plus",
    name: "Pro+ Plan",
    amount: 3999,
    currency: "INR",
    interval: "month",
    features: [
      "Everything in Pro",
      "Live instructor sessions",
      "Downloadable course resources",
      "24/7 dedicated support",
      "Early access to new courses",
    ],
  },
];

function getPricingPlans(_req, res) {
  return res.status(200).json({
    success: true,
    plans: PRICING_PLANS,
  });
}

function paymentDatabaseReady(res) {
  if (mongoose.connection.readyState === 1) {
    return true;
  }

  res.status(503).json({
    success: false,
    message: "Payment service is connecting to the database. Try again shortly.",
  });
  return false;
}

// CREATE ORDER
async function createOrder(req, res) {
  try {
    if (!paymentDatabaseReady(res)) {
      return;
    }

    const {
      userId,
      orderId,
      planId,
      amount,
      customerName,
      customerEmail,
    } = req.body;
    const selectedPlan = planId
      ? PRICING_PLANS.find((plan) => plan.id === planId)
      : undefined;
    const resolvedAmount = selectedPlan?.amount ?? Number(amount);
    const resolvedOrderId = orderId || planId;

    if (!userId || !resolvedOrderId || !resolvedAmount) {
      return res.status(400).json({
        success: false,
        message: "userId and a paid plan or order amount are required",
      });
    }

    if (planId && !selectedPlan) {
      return res.status(404).json({
        success: false,
        message: "Pricing plan not found",
      });
    }

    if (resolvedAmount <= 0) {
      return res.status(400).json({
        success: false,
        message: "Amount must be greater than 0",
      });
    }

    const receipt = `receipt_${Date.now()}`;

    const razorpayOrder = await razorpay.orders.create({
      amount: Math.round(resolvedAmount * 100),
      currency: "INR",
      receipt,
      notes: {
        userId,
        orderId: resolvedOrderId,
        planId: selectedPlan?.id || "",
        planName: selectedPlan?.name || "",
        customerName: customerName || "",
        customerEmail: customerEmail || "",
      },
    });

    const payment = await Payment.create({
      userId,
      orderId: resolvedOrderId,
      amount: resolvedAmount,
      currency: "INR",
      receipt,
      razorpayOrderId: razorpayOrder.id,
      status: "created",
      notes: {
        planId: selectedPlan?.id || "",
        planName: selectedPlan?.name || "",
        customerName: customerName || "",
        customerEmail: customerEmail || "",
      },
    });

    return res.status(201).json({
      success: true,
      message: "Order created successfully",
      key: process.env.RAZORPAY_KEY_ID,
      payment,
      razorpayOrder,
    });
  } catch (error) {
    console.log("Create order error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to create order",
      error: error.message,
    });
  }
}

// VERIFY PAYMENT
async function verifyPayment(req, res) {
  try {
    if (!paymentDatabaseReady(res)) {
      return;
    }

    const {
      razorpay_order_id,
      razorpay_payment_id,
      razorpay_signature,
    } = req.body;

    if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature) {
      return res.status(400).json({
        success: false,
        message: "Payment verification fields are required",
      });
    }

    const payment = await Payment.findOne({
      razorpayOrderId: razorpay_order_id,
    });

    if (!payment) {
      return res.status(404).json({
        success: false,
        message: "Payment record not found",
      });
    }

    const body = razorpay_order_id + "|" + razorpay_payment_id;

    const expectedSignature = crypto
      .createHmac("sha256", process.env.RAZORPAY_SECRET_KEY)
      .update(body)
      .digest("hex");

    if (expectedSignature !== razorpay_signature) {
      payment.status = "failed";
      payment.razorpayPaymentId = razorpay_payment_id;
      payment.razorpaySignature = razorpay_signature;

      await payment.save();

      return res.status(400).json({
        success: false,
        message: "Invalid payment signature",
      });
    }

    payment.status = "success";
    payment.razorpayPaymentId = razorpay_payment_id;
    payment.razorpaySignature = razorpay_signature;

    await payment.save();

    return res.status(200).json({
      success: true,
      message: "Payment verified successfully",
      payment,
    });
  } catch (error) {
    console.log("Verify payment error:", error);

    return res.status(500).json({
      success: false,
      message: "Payment verification failed",
      error: error.message,
    });
  }
}

// GET ALL PAYMENTS
async function getAllPayments(req, res) {
  try {
    if (!paymentDatabaseReady(res)) {
      return;
    }

    const payments = await Payment.find().sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      count: payments.length,
      payments,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to fetch payments",
      error: error.message,
    });
  }
}

// GET PAYMENT BY ID
async function getPaymentById(req, res) {
  try {
    if (!paymentDatabaseReady(res)) {
      return;
    }

    const { id } = req.params;

    const payment = await Payment.findById(id);

    if (!payment) {
      return res.status(404).json({
        success: false,
        message: "Payment not found",
      });
    }

    return res.status(200).json({
      success: true,
      payment,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to fetch payment",
      error: error.message,
    });
  }
}

// GET USER PAYMENTS
async function getUserPayments(req, res) {
  try {
    if (!paymentDatabaseReady(res)) {
      return;
    }

    const { userId } = req.params;

    const payments = await Payment.find({ userId }).sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      count: payments.length,
      payments,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to fetch user payments",
      error: error.message,
    });
  }
}

// REFUND PAYMENT
async function refundPayment(req, res) {
  try {
    if (!paymentDatabaseReady(res)) {
      return;
    }

    const { paymentId } = req.params;
    const { amount } = req.body;

    const payment = await Payment.findById(paymentId);

    if (!payment) {
      return res.status(404).json({
        success: false,
        message: "Payment not found",
      });
    }

    if (payment.status !== "success") {
      return res.status(400).json({
        success: false,
        message: "Only successful payments can be refunded",
      });
    }

    if (!payment.razorpayPaymentId) {
      return res.status(400).json({
        success: false,
        message: "Razorpay payment ID not found",
      });
    }

    const refundOptions = {};

    if (amount) {
      refundOptions.amount = Math.round(Number(amount) * 100);
    }

    const refund = await razorpay.payments.refund(
      payment.razorpayPaymentId,
      refundOptions
    );

    payment.status = "refunded";
    await payment.save();

    return res.status(200).json({
      success: true,
      message: "Payment refunded successfully",
      refund,
      payment,
    });
  } catch (error) {
    console.log("Refund error:", error);

    return res.status(500).json({
      success: false,
      message: "Refund failed",
      error: error.message,
    });
  }
}

// WEBHOOK
async function razorpayWebhook(req, res) {
  try {
    const webhookSecret = process.env.RAZORPAY_WEBHOOK_SECRET;

    const signature = req.headers["x-razorpay-signature"];

    const expectedSignature = crypto
      .createHmac("sha256", webhookSecret)
      .update(JSON.stringify(req.body))
      .digest("hex");

    if (signature !== expectedSignature) {
      return res.status(400).json({
        success: false,
        message: "Invalid webhook signature",
      });
    }

    const event = req.body.event;
    const payload = req.body.payload;

    console.log("Webhook event:", event);

    if (event === "payment.captured") {
      const razorpayPaymentId = payload.payment.entity.id;
      const razorpayOrderId = payload.payment.entity.order_id;
      const method = payload.payment.entity.method;

      await Payment.findOneAndUpdate(
        { razorpayOrderId },
        {
          status: "success",
          razorpayPaymentId,
          paymentMethod: method,
        }
      );
    }

    if (event === "payment.failed") {
      const razorpayOrderId = payload.payment.entity.order_id;

      await Payment.findOneAndUpdate(
        { razorpayOrderId },
        {
          status: "failed",
        }
      );
    }

    return res.status(200).json({
      success: true,
      message: "Webhook received",
    });
  } catch (error) {
    console.log("Webhook error:", error);

    return res.status(500).json({
      success: false,
      message: "Webhook failed",
      error: error.message,
    });
  }
}

module.exports = {
  getPricingPlans,
  createOrder,
  verifyPayment,
  getAllPayments,
  getPaymentById,
  getUserPayments,
  refundPayment,
  razorpayWebhook,
};
