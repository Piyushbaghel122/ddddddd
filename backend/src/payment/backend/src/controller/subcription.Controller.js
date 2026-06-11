const crypto = require("crypto");
const mongoose = require("mongoose");
const razorpay = require("../utils/razorpay");
const Subscription = require("../model/subscription.model");

function dateFromUnix(timestamp) {
  return timestamp ? new Date(timestamp * 1000) : undefined;
}

function localStatus(razorpayStatus) {
  if (["active", "authenticated"].includes(razorpayStatus)) {
    return "active";
  }

  if (["cancelled", "completed"].includes(razorpayStatus)) {
    return "cancelled";
  }

  if (razorpayStatus === "expired") {
    return "expired";
  }

  return "pending";
}

function validObjectId(value) {
  return mongoose.Types.ObjectId.isValid(value);
}

async function createSubscription(req, res) {
  try {
    const {
      userId,
      planId,
      planName,
      amount,
      currency = "INR",
      totalCount,
      quantity = 1,
      customerNotify = true,
      startAt,
      expireBy,
      notes = {},
    } = req.body;

    if (!userId || !planId || !planName || amount === undefined || !totalCount) {
      return res.status(400).json({
        success: false,
        message:
          "userId, planId, planName, amount and totalCount are required",
      });
    }

    if (!validObjectId(userId)) {
      return res.status(400).json({
        success: false,
        message: "A valid userId is required",
      });
    }

    if (Number(amount) < 0 || Number(totalCount) < 1 || Number(quantity) < 1) {
      return res.status(400).json({
        success: false,
        message: "Amount cannot be negative and counts must be at least 1",
      });
    }

    const activeSubscription = await Subscription.findOne({
      userId,
      status: { $in: ["pending", "active"] },
    });

    if (activeSubscription) {
      return res.status(409).json({
        success: false,
        message: "User already has a pending or active subscription",
        subscription: activeSubscription,
      });
    }

    const razorpayPayload = {
      plan_id: planId,
      total_count: Number(totalCount),
      quantity: Number(quantity),
      customer_notify: Boolean(customerNotify),
      notes: {
        ...notes,
        userId: String(userId),
        planName,
      },
    };

    if (startAt) {
      razorpayPayload.start_at = Number(startAt);
    }

    if (expireBy) {
      razorpayPayload.expire_by = Number(expireBy);
    }

    const razorpaySubscription =
      await razorpay.subscriptions.create(razorpayPayload);

    const subscription = await Subscription.create({
      userId,
      planName,
      razorpayPlanId: planId,
      razorpaySubscriptionId: razorpaySubscription.id,
      amount: Number(amount),
      currency,
      status: localStatus(razorpaySubscription.status),
      startDate:
        dateFromUnix(razorpaySubscription.start_at) ?? new Date(),
      endDate: dateFromUnix(razorpaySubscription.end_at),
      nextBillingDate: dateFromUnix(razorpaySubscription.charge_at),
      autoRenew: true,
      totalCount: Number(totalCount),
      paidCount: razorpaySubscription.paid_count ?? 0,
      shortUrl: razorpaySubscription.short_url ?? "",
    });

    return res.status(201).json({
      success: true,
      message: "Subscription created successfully",
      key: process.env.RAZORPAY_KEY_ID,
      subscription,
      razorpaySubscription,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to create subscription",
      error: error.message,
    });
  }
}

async function verifySubscription(req, res) {
  try {
    const {
      razorpay_payment_id,
      razorpay_subscription_id,
      razorpay_signature,
    } = req.body;

    if (
      !razorpay_payment_id ||
      !razorpay_subscription_id ||
      !razorpay_signature
    ) {
      return res.status(400).json({
        success: false,
        message: "Subscription verification fields are required",
      });
    }

    if (!process.env.RAZORPAY_SECRET_KEY) {
      return res.status(500).json({
        success: false,
        message: "Razorpay secret key is not configured",
      });
    }

    const expectedSignature = crypto
      .createHmac("sha256", process.env.RAZORPAY_SECRET_KEY)
      .update(`${razorpay_payment_id}|${razorpay_subscription_id}`)
      .digest("hex");

    const supplied = Buffer.from(razorpay_signature, "utf8");
    const expected = Buffer.from(expectedSignature, "utf8");
    const signatureIsValid =
      supplied.length === expected.length &&
      crypto.timingSafeEqual(supplied, expected);

    if (!signatureIsValid) {
      return res.status(400).json({
        success: false,
        message: "Invalid subscription signature",
      });
    }

    const remoteSubscription = await razorpay.subscriptions.fetch(
      razorpay_subscription_id
    );

    const subscription = await Subscription.findOneAndUpdate(
      { razorpaySubscriptionId: razorpay_subscription_id },
      {
        status: localStatus(remoteSubscription.status),
        razorpayPaymentId: razorpay_payment_id,
        lastPaymentDate: new Date(),
        startDate:
          dateFromUnix(remoteSubscription.current_start) ??
          dateFromUnix(remoteSubscription.start_at) ??
          new Date(),
        endDate: dateFromUnix(remoteSubscription.end_at),
        nextBillingDate: dateFromUnix(remoteSubscription.charge_at),
        paidCount: remoteSubscription.paid_count ?? 0,
      },
      { new: true, runValidators: true }
    );

    if (!subscription) {
      return res.status(404).json({
        success: false,
        message: "Local subscription record not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Subscription verified successfully",
      subscription,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to verify subscription",
      error: error.message,
    });
  }
}

async function getUserSubscriptions(req, res) {
  try {
    const { userId } = req.params;

    if (!validObjectId(userId)) {
      return res.status(400).json({
        success: false,
        message: "A valid userId is required",
      });
    }

    const subscriptions = await Subscription.find({ userId }).sort({
      createdAt: -1,
    });

    return res.status(200).json({
      success: true,
      count: subscriptions.length,
      subscriptions,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to fetch subscriptions",
      error: error.message,
    });
  }
}

async function getCurrentSubscription(req, res) {
  try {
    const { userId } = req.params;

    if (!validObjectId(userId)) {
      return res.status(400).json({
        success: false,
        message: "A valid userId is required",
      });
    }

    const subscription = await Subscription.findOne({
      userId,
      status: { $in: ["pending", "active"] },
    }).sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      subscription,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to fetch current subscription",
      error: error.message,
    });
  }
}

async function getSubscriptionById(req, res) {
  try {
    const subscription = await Subscription.findById(req.params.id);

    if (!subscription) {
      return res.status(404).json({
        success: false,
        message: "Subscription not found",
      });
    }

    return res.status(200).json({
      success: true,
      subscription,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to fetch subscription",
      error: error.message,
    });
  }
}

async function cancelSubscription(req, res) {
  try {
    const { id } = req.params;
    const cancelAtCycleEnd = req.body.cancelAtCycleEnd !== false;
    const subscription = await Subscription.findById(id);

    if (!subscription) {
      return res.status(404).json({
        success: false,
        message: "Subscription not found",
      });
    }

    if (["cancelled", "expired"].includes(subscription.status)) {
      return res.status(400).json({
        success: false,
        message: "Subscription is already inactive",
      });
    }

    const remoteSubscription = await razorpay.subscriptions.cancel(
      subscription.razorpaySubscriptionId,
      cancelAtCycleEnd
    );

    subscription.status = localStatus(remoteSubscription.status);
    subscription.autoRenew = false;
    subscription.endDate =
      dateFromUnix(remoteSubscription.ended_at) ??
      dateFromUnix(remoteSubscription.end_at) ??
      subscription.endDate;
    subscription.nextBillingDate = undefined;
    await subscription.save();

    return res.status(200).json({
      success: true,
      message: cancelAtCycleEnd
        ? "Subscription will cancel at the end of the billing cycle"
        : "Subscription cancelled successfully",
      subscription,
      razorpaySubscription: remoteSubscription,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to cancel subscription",
      error: error.message,
    });
  }
}

module.exports = {
  createSubscription,
  verifySubscription,
  getUserSubscriptions,
  getCurrentSubscription,
  getSubscriptionById,
  cancelSubscription,
};
