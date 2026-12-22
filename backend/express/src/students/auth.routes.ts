import { Router } from "express";
import { requireAuth, requireRole } from "../middlewares/auth.js";
import { validateBody } from "../middlewares/validate.js";
import {
  getMeController,
  loginStudentController,
  logoutStudentController,
  registerStudentController,
  updateStudentProfileController,
} from "./auth.controller.js";
import {
  studentLoginSchema,
  studentProfileUpdateSchema,
  studentRegisterSchema,
} from "./auth.schemas.js";

const authRouter = Router();

authRouter.post(
  "/student/register",
  validateBody(studentRegisterSchema),
  registerStudentController
);
authRouter.post("/student/login", validateBody(studentLoginSchema), loginStudentController);
authRouter.post("/student/logout", requireAuth, logoutStudentController);
authRouter.get("/me", requireAuth, getMeController);
authRouter.patch(
  "/student/profile",
  requireAuth,
  requireRole("STUDENT"),
  validateBody(studentProfileUpdateSchema),
  updateStudentProfileController
);

export default authRouter;
