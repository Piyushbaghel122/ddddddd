import userModel from "../models/authModels.js";

export interface CreateUserInput {
  username: string;
  email: string;
  password: string;
  phone: string;
  country?: string;
}

export async function createUser({
  username,
  email,
  password,
  phone,
  country,
}: CreateUserInput) {
  if (!username || !email || !password || !phone) {
    throw new Error("All required fields must be provided");
  }

  return await userModel.create({
    username,
    email,
    password,
    phone,
    country,
  });
}

export async function findOne({
  email,
  password,
}: {
  email: string;
  password: string;
}) {
  return userModel.findOne({ email, password }).select("+password");
}

export async function findByResetToken(resetPasswordToken: string) {
  return userModel
    .findOne({
      resetPasswordToken,
      resetPasswordExpire: { $gt: new Date() },
    })
    .select("+password");
}

export async function findByEmail(email: string) {
  return userModel.findOne({ email });
}
