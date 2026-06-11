import { Router } from "express";
import {
  getProfileController,
  updateBasicInfoController,
  updateProfessionalController,
} from "../controller/MyProfileController.js";
import { requireUser } from "../middleware/authMiddleare.js";

const profileRouter = Router();

profileRouter.use(requireUser);
profileRouter.get("/", getProfileController);
profileRouter.patch("/basic", updateBasicInfoController);
profileRouter.patch("/professional", updateProfessionalController);

export default profileRouter;
