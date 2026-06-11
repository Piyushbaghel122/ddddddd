import type { NextFunction, Request, Response } from "express";
import jwt from "jsonwebtoken";
import userModel, { type User } from "../models/authModels.js";

interface TokenPayload {
  userId: string;
}

export interface AuthenticatedRequest extends Request {
  authUser?: User;
}

export async function requireUser(
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction
) {
  try {
    const authorization = req.headers.authorization;
    const bearerToken = authorization?.startsWith("Bearer ")
      ? authorization.slice(7)
      : undefined;
    const token = req.cookies?.token ?? bearerToken;

    if (!token) {
      return res.status(401).json({ message: "Authentication required" });
    }

    const secret = process.env.JWT_SECRET ?? "development-only-jwt-secret";
    const payload = jwt.verify(token, secret) as TokenPayload;
    const user = await userModel.findById(payload.userId);

    if (!user) {
      return res.status(401).json({ message: "User not found" });
    }

    req.authUser = user;
    next();
  } catch {
    return res.status(401).json({ message: "Invalid or expired token" });
  }
}
