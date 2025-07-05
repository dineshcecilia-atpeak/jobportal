// services/authService.ts
import pool from '../db';

export const loginCompany = async (email: string, password: string) => {
  const result = await pool.query(
    'SELECT * FROM company_login WHERE email = $1',
    [email]
  );

  if (result.rows.length === 0) {
    throw new Error("Invalid email");
  }

  const user = result.rows[0];

  if (user.password !== password) {
    throw new Error("Incorrect password");
  }

  return {
    company_id: user.company_id,
    email: user.email,
    message: "Login successful",
  };
};
