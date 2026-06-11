import { type Request, type Response, type NextFunction } from "express";
import crypto from "crypto";
import * as authServices from "../services/authServices.js";
import {
  sendPhoneOtp,
  verifyPhoneOtp,
} from "../services/phoneOtpService.js";
import blackListTokenModel from "../models/blackListTokenModel.js";
import type { AuthenticatedRequest } from "../middleware/authMiddleare.js";

export default async function registerController(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const { username, email, password, phone, country } = req.body;

    const hash = crypto.createHash("sha256").update(password).digest("hex");

    const user = await authServices.createUser({
      username,
      email,
      password: hash,
      phone,
      country,
    } as any);

    const token = user.generateAuthToken();

    res.cookie("token", token, {
      httpOnly: true,
      secure: false,
      sameSite: "lax",
    });

    return res.status(201).json({
      message: "User registered successfully",
      token,
      user,
    });
  } catch (error) {
    next(error);
  }
}

export function getMeController(req: AuthenticatedRequest, res: Response) {
  return res.status(200).json({
    user: req.authUser,
  });
}

export async function loginController(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const { email, password } = req.body;

    const hash = crypto.createHash("sha256").update(password).digest("hex");

    const user = (await authServices.findOne({
      email,
      password: hash,
    })) as any;

    if (!user) {
      return res.status(401).json({
        message: "Invalid email or password",
      });
    }

    const token = user.generateAuthToken();

    res.cookie("token", token, {
      httpOnly: true,
      secure: false,
      sameSite: "lax",
    });

    return res.status(200).json({
      message: "Login successfully",
      token,
      user,
    });
  } catch (error) {
    next(error);
  }
}

export async function logoutController(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const authorization = req.headers.authorization;

    const bearerToken = authorization?.startsWith("Bearer ")
      ? authorization.slice(7)
      : undefined;

    const token = req.cookies?.token ?? bearerToken;

    res.clearCookie("token", {
      httpOnly: true,
      secure: false,
      sameSite: "lax",
    });

    if (token) {
      await blackListTokenModel.updateOne(
        { token },
        { $setOnInsert: { token } },
        { upsert: true }
      );
    }

    return res.status(200).json({
      message: "Logged out successfully",
    });
  } catch (error) {
    next(error);
  }
}

export async function forgotPassword(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const email = String(req.body.email).trim().toLowerCase();

    const user = await authServices.findByEmail(email);

    if (!user) {
      return res.status(200).json({
        message: "If the email exists, a password reset link has been created",
      });
    }

    const resetToken = crypto.randomBytes(32).toString("hex");

    user.resetPasswordToken = crypto
      .createHash("sha256")
      .update(resetToken)
      .digest("hex");

    user.resetPasswordExpire = new Date(Date.now() + 15 * 60 * 1000);

    await user.save();

    return res.status(200).json({
      message: "If the email exists, a password reset link has been created",
      ...(process.env.NODE_ENV !== "production" && { resetToken }),
    });
  } catch (error) {
    next(error);
  }
}

export async function resetPassword(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const resetToken = req.params.token;

    if (!resetToken || Array.isArray(resetToken)) {
      return res.status(400).json({
        message: "Invalid reset token",
      });
    }

    const hashedToken = crypto
      .createHash("sha256")
      .update(resetToken)
      .digest("hex");

    const user = await authServices.findByResetToken(hashedToken);

    if (!user) {
      return res.status(400).json({
        message: "Reset token is invalid or has expired",
      });
    }

    user.password = crypto
      .createHash("sha256")
      .update(req.body.password)
      .digest("hex");

    user.resetPasswordToken = undefined;
    user.resetPasswordExpire = undefined;

    await user.save();

    return res.status(200).json({
      message: "Password reset successfully",
    });
  } catch (error) {
    next(error);
  }
}

export async function sendOtpController(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const result = await sendPhoneOtp(req.body.phone);

    return res.status(200).json({
      message: "OTP sent successfully",
      ...result,
    });
  } catch (error) {
    next(error);
  }
}

export async function verifyOtpController(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const result = await verifyPhoneOtp(req.body.phone, req.body.otp);

    if (!result.verified) {
      return res.status(400).json({
        message: "Invalid or expired OTP",
        ...result,
      });
    }

    return res.status(200).json({
      message: "Phone number verified successfully",
      ...result,
    });
  } catch (error) {
    next(error);
  }
}

