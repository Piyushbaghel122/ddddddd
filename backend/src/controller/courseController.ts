import type { NextFunction, Request, Response } from "express";
import type { AuthenticatedRequest } from "../middleware/authMiddleare.js";
import {
  createCourse,
  deleteCourse,
  enrollInCourse,
  getCourseById,
  getEnrolledCourses,
  getLeaderboard,
  getPublishedCourses,
  updateCourse,
} from "../services/courseServices.js";

function getUserId(req: AuthenticatedRequest) {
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

function getCourseId(req: Request) {
  const courseId = req.params.courseId;
  return Array.isArray(courseId) ? courseId[0] : courseId;
}

export async function createCourseController(
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction
) {
  try {
    const course = await createCourse(getUserId(req), req.body);
    return res.status(201).json({
      message: "Course created successfully",
      course,
    });
  } catch (error) {
    next(error);
  }
}

export async function getCoursesController(
  _req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const courses = await getPublishedCourses();
    return res.status(200).json({ courses });
  } catch (error) {
    next(error);
  }
}

export async function getCourseController(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const course = await getCourseById(getCourseId(req));

    if (!course) {
      return res.status(404).json({ message: "Course not found" });
    }

    return res.status(200).json({ course });
  } catch (error) {
    next(error);
  }
}

export async function updateCourseController(
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction
) {
  try {
    const course = await updateCourse(
      getCourseId(req),
      getUserId(req),
      req.body
    );

    if (!course) {
      return res.status(404).json({
        message: "Course not found or you are not the owner",
      });
    }

    return res.status(200).json({
      message: "Course updated successfully",
      course,
    });
  } catch (error) {
    next(error);
  }
}

export async function deleteCourseController(
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction
) {
  try {
    const course = await deleteCourse(getCourseId(req), getUserId(req));

    if (!course) {
      return res.status(404).json({
        message: "Course not found or you are not the owner",
      });
    }

    return res.status(200).json({
      message: "Course deleted successfully",
    });
  } catch (error) {
    next(error);
  }
}

export async function enrollCourseController(
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction
) {
  try {
    const result = await enrollInCourse(getCourseId(req), getUserId(req));

    if (result.status === "not_found") {
      return res.status(404).json({ message: "Published course not found" });
    }

    if (result.status === "already_enrolled") {
      return res.status(409).json({
        message: "You are already enrolled in this course",
        enrollment: result.enrollment,
      });
    }

    return res.status(201).json({
      message: "Course enrolled successfully",
      enrollment: result.enrollment,
    });
  } catch (error) {
    next(error);
  }
}

export async function getMyCoursesController(
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction
) {
  try {
    const enrollments = await getEnrolledCourses(getUserId(req));
    return res.status(200).json({ enrollments });
  } catch (error) {
    next(error);
  }
}

export async function getLeaderboardController(
  _req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const leaderboard = await getLeaderboard();
    const rankedLeaderboard = leaderboard.map((entry, index) => ({
      ...entry,
      rank: index + 1,
    }));

    return res.status(200).json({
      total: rankedLeaderboard.length,
      leaderboard: rankedLeaderboard,
    });
  } catch (error) {
    next(error);
  }
}
