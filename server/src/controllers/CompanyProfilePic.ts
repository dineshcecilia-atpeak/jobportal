import { Request, Response } from "express";
import pool from "../db";

import { Request, Response } from "express";
import pool from "../db";

export const uploadCompanyProfilePic = async (req: Request, res: Response) => {
  try {
    const companyId = Number(req.params.id);
    const file = req.file;

    if (!file) {
      return res.status(400).json({ error: "No file uploaded." });
    }

    const filePath = `/uploads/company_profile_pics/${file.filename}`;

    await pool.query(
      `INSERT INTO company_profile_pictures (company_id, profile_pic_url) VALUES ($1, $2)`,
      [companyId, filePath]
    );

    res.status(200).json({ message: "Profile picture uploaded", profile_pic: filePath });
  } catch (error) {
    console.error("Profile pic upload error:", error);
    res.status(500).json({ error: "Failed to upload profile picture" });
  }
};

export default uploadCompanyProfilePic;
