import type { Request, Response } from "express";
import { AppError } from "../middlewares/errorHandler.js";
import type {
  StudentLoginInput,
  StudentProfileUpdateInput,
  StudentRegisterInput,
} from "./auth.schemas.js";
import {
  getCurrentUser,
  loginStudent,
  logoutStudent,
  registerStudent,
  updateStudentProfile,
} from "./auth.service.js";

export async function registerStudentController(req: Request, res: Response): Promise<void> {
  const result = await registerStudent(req.body as StudentRegisterInput);
  res.status(201).json(result);
}

export async function loginStudentController(req: Request, res: Response): Promise<void> {
  const result = await loginStudent(req.body as StudentLoginInput);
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
