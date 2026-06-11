const mongoose = require("mongoose");

// export interface ISubscription extends Document {
//   userId: mongoose.Types.ObjectId;
//   planName: string;
//   amount: number;
//   currency: string;

//   status: "active" | "pending" | "cancelled" | "expired";

//   startDate: Date;
//   endDate: Date;

//   nextBillingDate: Date;
//   lastPaymentDate?: Date;

//   autoRenew: boolean;

//   createdAt: Date;
//   updatedAt: Date;
// }


const subscriptionSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },

    planName: {
      type: String,
      required: true,
      trim: true,
    },

    razorpayPlanId: {
      type: String,
      required: true,
      trim: true,
    },

    razorpaySubscriptionId: {
      type: String,
      required: true,
      unique: true,
      index: true,
    },

    razorpayPaymentId: {
      type: String,
      default: "",
    },

    amount: {
      type: Number,
      required: true,
      min: 0,
    },

    currency: {
      type: String,
      default: "INR",
      uppercase: true,
    },

    status: {
      type: String,
      enum: ["pending", "active", "cancelled", "expired"],
      default: "pending",
      index: true,
    },

    startDate: {
      type: Date,
      default: Date.now,
    },

    endDate: {
      type: Date,
    },

    nextBillingDate: {
      type: Date,
      index: true,
    },

    lastPaymentDate: {
      type: Date,
    },

    autoRenew: {
      type: Boolean,
      default: true,
    },

    totalCount: {
      type: Number,
      required: true,
      min: 1,
    },

    paidCount: {
      type: Number,
      default: 0,
      min: 0,
    },

    shortUrl: {
      type: String,
      default: "",
    },
  },
  {
    timestamps: true,
  }
);

// Compound Indexes
subscriptionSchema.index({ userId: 1, status: 1 });
subscriptionSchema.index({ userId: 1, nextBillingDate: 1 });
subscriptionSchema.index({ status: 1 });
subscriptionSchema.index({ createdAt: -1 });

const Subscription = mongoose.model(
  "Subscription",
  subscriptionSchema
);

module.exports = Subscription;
