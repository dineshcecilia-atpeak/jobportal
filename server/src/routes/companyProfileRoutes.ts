import express from "express";
import * as profileController from "./../controllers/companyProfileController";
const router = express.Router();

router.get("/", profileController.getProfiles);
router.post("/", profileController.createProfile);
router.get("/:id", profileController.getProfileById);
router.put("/:id", profileController.updateProfile);
router.delete("/:id", profileController.deleteProfile);
router.get("/search", profileController.searchProfiles);

export default router;
