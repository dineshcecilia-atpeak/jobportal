// controllers/authController.ts
import { Request, Response } from 'express';
import { loginCompany } from '../services/authService';

export const loginUser = async (req: Request, res: Response) => {
  const { email, password } = req.body;

  try {
    const result = await loginCompany(email, password);
    res.status(200).json(result); // sends: company_id, email, message
  } catch (err: any) {
    console.error("Login error:", err.message);
    res.status(401).json({ message: err.message });
  }
};
