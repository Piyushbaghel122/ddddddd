import mongoose from "mongoose";

const kycSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },

    fullName: {
      type: String,
      required: true,
      trim: true,
    },

    panNumber: {
      type: String,
      required: true,
      uppercase: true,
      unique: true,
      trim: true,
      match: [
        /^[A-Z]{5}[0-9]{4}[A-Z]{1}$/,
        "Invalid PAN Number",
      ],
    },

    aadhaarNumber: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      match: [
        /^[2-9]{1}[0-9]{11}$/,
        "Invalid Aadhaar Number",
      ],
    },

    dateOfBirth: {
      type: Date,
      required: true,
    },

    address: {
      type: String,
      required: true,
      trim: true,
    },

    panImage: {
      type: String,
    },

    aadhaarFront: {
      type: String,
    },

    aadhaarBack: {
      type: String,
    },

    selfieImage: {
      type: String,
    },

    status: {
      type: String,
      enum: ["pending", "verified", "rejected"],
      default: "pending",
      index: true,
    },

    rejectionReason: {
      type: String,
    },

    verifiedAt: {
      type: Date,
    },
  },
  {
    timestamps: true,
  }
);

// Indexes
kycSchema.index({ userId: 1 });
kycSchema.index({ panNumber: 1 });
kycSchema.index({ aadhaarNumber: 1 });
kycSchema.index({ status: 1 });

const KYC = mongoose.model("KYC", kycSchema);

export default KYC;