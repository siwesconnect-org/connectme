import { Router } from "express";
import { requireAuth, requireRole } from "../middlewares/auth.js";
import { validateBody } from "../middlewares/validate.js";
import {
  getOrganizationMeController,
  googleOrganizationAuthController,
  loginOrganizationController,
  logoutOrganizationController,
  registerOrganizationController,
  resetOrganizationPasswordController,
  sendOrganizationPasswordResetOtpController,
  sendOrganizationVerificationOtpController,
  updateOrganizationProfileController,
  verifyOrganizationEmailController,
  verifyOrganizationPasswordResetCodeController,
} from "./auth.controller.js";
import {
  emailOnlySchema,
  organizationGoogleAuthSchema,
  organizationLoginSchema,
  organizationPasswordResetSchema,
  organizationProfileUpdateSchema,
  organizationRegisterSchema,
  verifyEmailSchema,
} from "./auth.schemas.js";

const organizationRouter = Router();

organizationRouter.post(
  "/register",
  validateBody(organizationRegisterSchema),
  registerOrganizationController
);
organizationRouter.post(
  "/login",
  validateBody(organizationLoginSchema),
  loginOrganizationController
);
organizationRouter.post(
  "/google",
  validateBody(organizationGoogleAuthSchema),
  googleOrganizationAuthController
);
organizationRouter.patch(
  "/profile",
  requireAuth,
  requireRole("ORGANIZATION"),
  validateBody(organizationProfileUpdateSchema),
  updateOrganizationProfileController
);
organizationRouter.post(
  "/forgot-password/send",
  validateBody(emailOnlySchema),
  sendOrganizationPasswordResetOtpController
);
organizationRouter.post(
  "/forgot-password/resend",
  validateBody(emailOnlySchema),
  sendOrganizationPasswordResetOtpController
);
organizationRouter.post(
  "/forgot-password/verify",
  validateBody(verifyEmailSchema),
  verifyOrganizationPasswordResetCodeController
);
organizationRouter.post(
  "/forgot-password/reset",
  validateBody(organizationPasswordResetSchema),
  resetOrganizationPasswordController
);
organizationRouter.post("/logout", requireAuth, logoutOrganizationController);
organizationRouter.get("/me", requireAuth, requireRole("ORGANIZATION"), getOrganizationMeController);
organizationRouter.post(
  "/verify-email/send",
  validateBody(emailOnlySchema),
  sendOrganizationVerificationOtpController
);
organizationRouter.post(
  "/verify-email/resend",
  validateBody(emailOnlySchema),
  sendOrganizationVerificationOtpController
);
organizationRouter.post(
  "/verify-email/confirm",
  validateBody(verifyEmailSchema),
  verifyOrganizationEmailController
);

export default organizationRouter;
