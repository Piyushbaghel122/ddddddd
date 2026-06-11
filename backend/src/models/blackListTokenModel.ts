import mongoose, { type Document } from "mongoose";

interface BlackListToken extends Document {
  token: string;
  createdAt: Date;
}

const blackListTokenSchema = new mongoose.Schema<BlackListToken>(
  {
    token: {
      type: String,
      required: true,
      unique: true,
    },
  }, 

  {
    timestamps: true,
  }
);

blackListTokenSchema.index(
  { createdAt: 1 },
  { expireAfterSeconds: 24 * 60 * 60 }
);

const blackListTokenModel = mongoose.model<BlackListToken>(
  "BlackListToken",
  blackListTokenSchema
);

export default blackListTokenModel;
