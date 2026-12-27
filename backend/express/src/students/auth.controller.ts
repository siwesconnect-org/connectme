import type { Request, Response } from "express";
import { AppError } from "../middlewares/errorHandler.js";
import type {
  StudentEmailOnlyInput,
  StudentGoogleAuthInput,
  StudentLoginInput,
  StudentPasswordResetInput,
  StudentProfileUpdateInput,
  StudentRegisterInput,
  StudentVerifyEmailInput,
} from "./auth.schemas.js";
import {
  authenticateStudentWithGoogle,
  getCurrentUser,
  loginStudent,
  logoutStudent,
  registerStudent,
  resetStudentPassword,
  sendStudentPasswordResetOtp,
  sendStudentVerificationOtp,
  updateStudentProfile,
  verifyStudentEmailOtp,
  verifyStudentPasswordResetCode,
} from "./auth.service.js";

export async function registerStudentController(req: Request, res: Response): Promise<void> {
  const result = await registerStudent(req.body as StudentRegisterInput);
  res.status(201).json(result);
}

export async function loginStudentController(req: Request, res: Response): Promise<void> {
  const result = await loginStudent(req.body as StudentLoginInput);
  res.status(200).json(result);
}

export async function googleStudentAuthController(req: Request, res: Response): Promise<void> {
  const result = await authenticateStudentWithGoogle(req.body as StudentGoogleAuthInput);
  res.status(result.isNewUser ? 201 : 200).json(result);
}

export async function sendStudentVerificationOtpController(
  req: Request,
  res: Response
): Promise<void> {
  const { email } = req.body as StudentEmailOnlyInput;
  await sendStudentVerificationOtp(email);
  res.status(200).json({ message: "Verification code sent" });
}

export async function verifyStudentEmailController(req: Request, res: Response): Promise<void> {
  const { email, code } = req.body as StudentVerifyEmailInput;
  const result = await verifyStudentEmailOtp({ email, code });
  res.status(200).json(result);
}

export async function sendStudentPasswordResetOtpController(
  req: Request,
  res: Response
): Promise<void> {
  const { email } = req.body as StudentEmailOnlyInput;
  await sendStudentPasswordResetOtp(email);
  res.status(200).json({
    message: "If an account exists for this email, a reset code has been sent",
  });
}

export async function verifyStudentPasswordResetCodeController(
  req: Request,
  res: Response
): Promise<void> {
  const { email, code } = req.body as StudentVerifyEmailInput;
  const result = await verifyStudentPasswordResetCode({ email, code });
  res.status(200).json(result);
}

export async function resetStudentPasswordController(
  req: Request,
  res: Response
): Promise<void> {
  const { email, code, new_password } = req.body as StudentPasswordResetInput;
  const result = await resetStudentPassword({ email, code, newPassword: new_password });
  res.status(200).json(result);
}

export async function logoutStudentController(req: Request, res: Response): Promise<void> {
  if (!req.auth) {
    throw new AppError(401, "UNAUTHORIZED", "Authentication required");
  }
  await logoutStudent(req.auth.accessToken);
  res.status(200).json({ message: "Logged out successfully" });
}

export async function getMeController(req: Request, res: Response): Promise<void> {
  if (!req.auth) {
    throw new AppError(401, "UNAUTHORIZED", "Authentication required");
  }
  const result = await getCurrentUser(req.auth);
  res.status(200).json(result);
}

export async function updateStudentProfileController(req: Request, res: Response): Promise<void> {
  if (!req.auth) {
    throw new AppError(401, "UNAUTHORIZED", "Authentication required");
  }
  const profile = await updateStudentProfile(
    req.auth.userId,
    req.body as StudentProfileUpdateInput
  );
  res.status(200).json({ profile });
}
