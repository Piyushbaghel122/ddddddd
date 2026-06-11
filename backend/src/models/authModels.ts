import mongoose, { Document } from "mongoose";
import jwt from "jsonwebtoken";

export interface User extends Document {
  username: string;
  email: string;
  password: string;
  phone: string;
  country?: string;
  resetPasswordToken?: string;
  resetPasswordExpire?: Date;
  generateAuthToken(): string;
}

const authSchema = new mongoose.Schema<User>(
  {
    username: {
      type: String,
      required: true,
      trim: true,
      unique: true,
      minlength: 3,
    },
    email: {
      type: String,
      required: true,
      trim: true,
      lowercase: true,
      unique: true,
      match: [/^[a-zA-Z0-9._%+-]+@gmail\.com$/, "Only Gmail address allowed"],
    },

    password: {
      type: String,
      minlength: 6,
      select: false,
    },

    phone: {
      type: String,
      required: true,
    },

    country: {
      type: String,
      trim: true,
      default: "  +91, +1 , +44 ,    +1 , +61   +49  +65"
    },

    // forgot password token
    resetPasswordToken: {
      type: String,
    },

    // token expiry time
    resetPasswordExpire: {
      type: Date,
    },
  },
  {
    timestamps: true,
  }
);

authSchema.methods.generateAuthToken = function () {
  const secret = process.env.JWT_SECRET ?? "development-only-jwt-secret";

  return jwt.sign({ userId: this._id.toString() }, secret, {
    expiresIn: "7d",
  });
};

authSchema.index({ email: 1 }, { unique: true });
authSchema.index({ username: 1 }, { unique: true });
authSchema.index({ phone: 1 }, { unique: true });
authSchema.index({ createdAt: -1 });

const authModel = mongoose.model<User>("User", authSchema);

export default authModel;
