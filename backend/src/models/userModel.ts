import mongoose, { type Document } from "mongoose";

export interface IUser extends Document {
  userId: mongoose.Types.ObjectId;
  firstName: string;
  lastName: string;
  email: string;
  contact: string;
  role: "student" | "admin";
  avatar?: string;
  dateOfBirth?: Date;
  bio?: string;

  city?: string;
  state?: string;
  pincode?: string;
  country?: string;
}

const userSchema = new mongoose.Schema<IUser>(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      unique: true,
    },
    firstName: {
      type: String,
      required: true,
      trim: true,
    },
    lastName: {
      type: String,
      required: true,
      trim: true,
    },
    email: {
      type: String,
      required: true,
      lowercase: true,
      trim: true,
      match: [/^[a-zA-Z0-9._%+-]+@gmail\.com$/, "Only Gmail allowed"],
    },
    contact: {
      type: String,
      required: true,
      trim: true,
    },
    role: {
      type: String,
      required: true,
      enum: ["student", "admin"],
      default: "student",
    },

    avatar: String,
    dateOfBirth: Date,
    bio: String,

    city: {
      type: String,
      trim: true,
    },
    state: {
      type: String,
      trim: true,
    },

    pincode: {
      type: String,
      trim: true,
      match: [/^[1-9][0-9]{5}$/, "Invalid pincode"],
    },
    country: {
      type: String,
      trim: true,
      default: "India",
    },
  },
  {
    timestamps: true
  }
);

userSchema.index({ userId: 1 }, { unique: true });
userSchema.index({ email: 1 }, { unique: true });
userSchema.index({ contact: 1 }, { unique: true });
userSchema.index({ pincode: 1 });

const userModel = mongoose.model<IUser>("UserProfile", userSchema);

export default userModel;
