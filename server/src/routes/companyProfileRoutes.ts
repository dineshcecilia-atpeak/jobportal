/* tslint:disable */
import express from "express";
import * as profileController from "./../controllers/companyProfileController";
import {getProfileById} from "../controllers/companyProfileController"

const router = express.Router();

router.get("/", profileController.getProfiles);
router.post("/", profileController.createProfile);
router.get("/:id", getProfileById);

//router.put("/:id", profileController.updateProfile);
//router.delete("/:id", profileController.deleteProfile);
router.get("/search", profileController.searchProfiles);

export default router;
