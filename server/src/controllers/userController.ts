import { Request, Response } from 'express';
import pool from '../db2';

export const getUserProfile = async (req: Request, res: Response) => {
  const userId = req.user?.id;
  const role = req.user?.role;

  console.log("userId:", userId);
  console.log("role:", role);

  if (!userId || !role) {
    return res.status(401).json({ message: 'Unauthorized: Missing token data' });
  }

  try {
    const userResult = await pool.query(
      'SELECT id, email, role, phone, is_verified FROM users WHERE id = $1',
      [userId]
    );

    if (userResult.rows.length === 0) {
      return res.status(404).json({ message: 'User not found' });
    }

    const user = userResult.rows[0];

    if (role === 'candidate') {
      const candidateResult = await pool.query(
        'SELECT * FROM candidates WHERE user_id = $1',
        [userId]
      );

      if (candidateResult.rows.length === 0) {
        return res.status(404).json({ message: 'Candidate profile not found' });
      }

      return res.json({
        ...user,
        ...candidateResult.rows[0],
      });
    }

    if (role === 'company') {
      const companyResult = await pool.query(
        'SELECT * FROM companies WHERE user_id = $1',
        [userId]
      );

      if (companyResult.rows.length === 0) {
        return res.status(404).json({ message: 'Company profile not found' });
      }

      return res.json({
        ...user,
        ...companyResult.rows[0],
      });
    }

    return res.json(user);
  } catch (error: any) {
    res.status(500).json({ message: 'Failed to fetch profile' });
  }
};