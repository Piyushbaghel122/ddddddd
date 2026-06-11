import { Router } from "express";
import {
  createCourseController,
  deleteCourseController,
  enrollCourseController,
  getCourseController,
  getCoursesController,
  getLeaderboardController,
  getMyCoursesController,
  updateCourseController,
} from "../controller/courseController.js";
import { requireUser } from "../middleware/authMiddleare.js";

const courseRouter = Router();

courseRouter.get("/", getCoursesController);
courseRouter.get("/leaderboard", getLeaderboardController);
courseRouter.get("/enrolled/me", requireUser, getMyCoursesController);
courseRouter.post("/", requireUser, createCourseController);
courseRouter.get("/:courseId", getCourseController);
courseRouter.patch("/:courseId", requireUser, updateCourseController);
courseRouter.delete("/:courseId", requireUser, deleteCourseController);
courseRouter.post("/:courseId/enroll", requireUser, enrollCourseController);

export default courseRouter;
