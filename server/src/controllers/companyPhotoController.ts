import { Request, Response } from "express";
import pool from "../db";

// POST /api/profiles/:id/upload-photos
export const uploadCompanyPhotos = async (req: Request, res: Response) => {
  const companyId = req.params.id;
  const files = req.files as Express.Multer.File[];

  if (!files || files.length === 0) {
    return res.status(400).json({ error: "No files uploaded" });
  }

  try {
    const values = files.map((file) => `('${companyId}', '${file.filename}')`).join(", ");
    const query = `INSERT INTO company_photos (company_id, photo_url) VALUES ${values}`;
    await pool.query(query);

    res.status(200).json({ message: "Photos uploaded successfully" });
  } catch (err) {
    console.error("Upload error:", err);
    res.status(500).json({ error: "Failed to upload photos" });
  }
};
