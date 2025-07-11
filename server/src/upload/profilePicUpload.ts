// src/upload/profilePicUpload.ts
import multer from "multer";
import path from "path";
import fs from "fs";

const profilePicDir = path.join(__dirname, "..", "..", "uploads", "company_profile_pics");
if (!fs.existsSync(profilePicDir)) fs.mkdirSync(profilePicDir, { recursive: true });

const storage = multer.diskStorage({
  destination: (_, __, cb) => cb(null, profilePicDir),
  filename: (_, file, cb) => cb(null, `${Date.now()}-${file.originalname}`),
});

export const upload = multer({ storage });
