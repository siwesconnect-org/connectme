import type { Request, Response } from "express";
import { AppError } from "../middlewares/errorHandler.js";
import type {
  EmailOnlyInput,
  OrganizationGoogleAuthInput,
  OrganizationLoginInput,
  OrganizationPasswordResetInput,
  OrganizationProfileUpdateInput,
  OrganizationRegisterInput,
  VerifyEmailInput,
} from "./auth.schemas.js";
import {
  authenticateOrganizationWithGoogle,
  getCurrentOrganizationProfile,
  loginOrganization,
  logoutOrganization,
  registerOrganization,
  resetOrganizationPassword,
  sendOrganizationPasswordResetOtp,
  sendOrganizationVerificationOtp,
  updateOrganizationProfile,
  verifyOrganizationEmailOtp,
  verifyOrganizationPasswordResetCode,
} from "./auth.service.js";

export async function registerOrganizationController(req: Request, res: Response): Promise<void> {
  const result = await registerOrganization(req.body as OrganizationRegisterInput);
  res.status(201).json(result);
}

export async function loginOrganizationController(req: Request, res: Response): Promise<void> {
  const result = await loginOrganization(req.body as OrganizationLoginInput);
  res.status(200).json(result);
}

export async function googleOrganizationAuthController(req: Request, res: Response): Promise<void> {
  const result = await authenticateOrganizationWithGoogle(req.body as OrganizationGoogleAuthInput);
  res.status(result.isNewUser ? 201 : 200).json(result);
}

export async function updateOrganizationProfileController(
  req: Request,
  res: Response
): Promise<void> {
  if (!req.auth) {
    throw new AppError(401, "UNAUTHORIZED", "Authentication required");
  }
  const profile = await updateOrganizationProfile(
    req.auth.userId,
    req.body as OrganizationProfileUpdateInput
  );
  res.status(200).json({ profile });
}

export async function sendOrganizationPasswordResetOtpController(
  req: Request,
  res: Response
): Promise<void> {
  const { email } = req.body as EmailOnlyInput;
  await sendOrganizationPasswordResetOtp(email);
  res.status(200).json({
    message: "If an account exists for this email, a reset code has been sent",
  });
}

export async function verifyOrganizationPasswordResetCodeController(
  req: Request,
  res: Response
): Promise<void> {
  const { email, code } = req.body as VerifyEmailInput;
  const result = await verifyOrganizationPasswordResetCode({ email, code });
  res.status(200).json(result);
}

export async function resetOrganizationPasswordController(
  req: Request,
  res: Response
): Promise<void> {
  const { email, code, new_password } = req.body as OrganizationPasswordResetInput;
  const result = await resetOrganizationPassword({ email, code, newPassword: new_password });
  res.status(200).json(result);
}

export async function logoutOrganizationController(req: Request, res: Response): Promise<void> {
  if (!req.auth) {
    throw new AppError(401, "UNAUTHORIZED", "Authentication required");
  }
  await logoutOrganization(req.auth.accessToken);
  res.status(200).json({ message: "Logged out successfully" });
}

export async function getOrganizationMeController(req: Request, res: Response): Promise<void> {
  if (!req.auth) {
    throw new AppError(401, "UNAUTHORIZED", "Authentication required");
  }
  const result = await getCurrentOrganizationProfile(req.auth.userId);
  res.status(200).json(result);
}

export async function sendOrganizationVerificationOtpController(
  req: Request,
  res: Response
): Promise<void> {
  const { email } = req.body as EmailOnlyInput;
  await sendOrganizationVerificationOtp(email);
  res.status(200).json({ message: "Verification code sent" });
}

export async function verifyOrganizationEmailController(
  req: Request,
  res: Response
): Promise<void> {
  const { email, code } = req.body as VerifyEmailInput;
  const result = await verifyOrganizationEmailOtp({ email, code });
  res.status(200).json(result);
}
