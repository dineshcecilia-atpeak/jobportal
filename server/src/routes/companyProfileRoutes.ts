import express from "express";
import * as profileController from "../controllers/companyProfileController";
import * as photoController from "../controllers/companyPhotoController";
import { upload } from "../upload"; 
import { upload as uploadProfilePic } from "../upload/profilePicUpload"; 
import uploadCompanyProfilePic from "../controllers/CompanyProfilePic";

const router = express.Router();

router.get("/", profileController.getProfiles);
router.post("/", profileController.createProfile);
router.get("/:id", profileController.getProfileById);
router.put("/:id", profileController.updateProfile);
router.delete("/:id", profileController.deleteProfile);
router.put("/branches/update-status", profileController.updateBranchStatus);
router.get("/branches/headquarter/:hqId", profileController.getBranchesForHeadquarter);



router.post(
  "/:id/upload-photos",
  upload.array("company_photos"),
  photoController.uploadCompanyPhotos
);

router.post(
  "/:id/upload-profile-pic",
  uploadProfilePic.single("profile_pic"),
  uploadCompanyProfilePic
);

export default router;
