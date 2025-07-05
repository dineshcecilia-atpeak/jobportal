import express from "express";
import * as profileController from "../controllers/companyProfileController";
import * as photoController from "../controllers/companyPhotoController";
import { upload } from "../upload"; // ✅ This fixes the error

const router = express.Router();

router.get("/", profileController.getProfiles);
router.post("/", profileController.createProfile);
router.get("/:id", profileController.getProfileById);
router.put("/:id", profileController.updateProfile);
router.delete("/:id", profileController.deleteProfile);


// ✅ File upload route
router.post(
  "/:id/upload-photos",
  upload.array("company_photos"),
  photoController.uploadCompanyPhotos
);

export default router;
