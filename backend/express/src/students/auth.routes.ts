import { Router } from "express";
import { requireAuth, requireRole } from "../middlewares/auth.js";
import { validateBody } from "../middlewares/validate.js";
import { googleAuthCallbackController, startGoogleAuthController } from "../lib/googleRedirect.js";
import {
  getMeController,
  googleStudentAuthController,
  loginStudentController,
  logoutStudentController,
  registerStudentController,
  resetStudentPasswordController,
  sendStudentPasswordResetOtpController,
  sendStudentVerificationOtpController,
  updateStudentProfileController,
  verifyStudentEmailController,
  verifyStudentPasswordResetCodeController,
} from "./auth.controller.js";
import {
  studentEmailOnlySchema,
  studentGoogleAuthSchema,
  studentLoginSchema,
  studentPasswordResetSchema,
  studentProfileUpdateSchema,
  studentRegisterSchema,
  studentVerifyEmailSchema,
} from "./auth.schemas.js";

const authRouter = Router();

authRouter.post(
  "/student/register",
  validateBody(studentRegisterSchema),
  registerStudentController
);
authRouter.post("/student/login", validateBody(studentLoginSchema), loginStudentController);
authRouter.get("/google/start", startGoogleAuthController);
authRouter.get("/google/callback", googleAuthCallbackController);
authRouter.post(
  "/student/google",
  validateBody(studentGoogleAuthSchema),
  googleStudentAuthController
);
authRouter.post(
  "/student/verify-email/send",
  validateBody(studentEmailOnlySchema),
  sendStudentVerificationOtpController
);
authRouter.post(
  "/student/verify-email/resend",
  validateBody(studentEmailOnlySchema),
  sendStudentVerificationOtpController
);
authRouter.post(
  "/student/verify-email/confirm",
  validateBody(studentVerifyEmailSchema),
  verifyStudentEmailController
);
authRouter.post(
  "/student/forgot-password/send",
  validateBody(studentEmailOnlySchema),
  sendStudentPasswordResetOtpController
);
authRouter.post(
  "/student/forgot-password/resend",
  validateBody(studentEmailOnlySchema),
  sendStudentPasswordResetOtpController
);
authRouter.post(
  "/student/forgot-password/verify",
  validateBody(studentVerifyEmailSchema),
  verifyStudentPasswordResetCodeController
);
authRouter.post(
  "/student/forgot-password/reset",
  validateBody(studentPasswordResetSchema),
  resetStudentPasswordController
);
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
