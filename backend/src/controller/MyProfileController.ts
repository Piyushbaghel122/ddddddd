import type { NextFunction, Response } from "express";
import type { AuthenticatedRequest } from "../middleware/authMiddleare.js";
import {
  getProfile,
  updateBasicInfo,
  updateProfessionalInfo,
} from "../services/ProfileServics.js";

function authenticatedUserId(req: AuthenticatedRequest) {
  const userId = req.authUser?._id?.toString();

  if (!userId) {
    const error = new Error("Authentication required") as Error & {
      status?: number;
    };
    error.status = 401;
    throw error;
  }

  return userId;
}

export async function getProfileController(
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction
) {
  try {
    const profile = await getProfile(authenticatedUserId(req));

    return res.status(200).json({
      account: req.authUser,
      ...profile,
    });
  } catch (error) {
    next(error);
  }
}

export async function updateBasicInfoController(
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction
) {
  try {
    const basicInfo = await updateBasicInfo(
      authenticatedUserId(req),
      req.body
    );

    return res.status(200).json({
      message: "Basic profile updated successfully",
      basicInfo,
    });
  } catch (error) {
    next(error);
  }
}

export async function updateProfessionalController(
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction
) {
  try {
    const professional = await updateProfessionalInfo(
      authenticatedUserId(req),
      req.body
    );

    return res.status(200).json({
      message: "Professional profile updated successfully",
      professional,
    });
  } catch (error) {
    next(error);
  }
}
