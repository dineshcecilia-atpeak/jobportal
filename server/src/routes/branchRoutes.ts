import express from "express";
import * as branchController from "../controllers/branchController";

const router = express.Router();

router.post("/", branchController.createBranch);  // POST /api/branches
router.get("/", branchController.getBranches);    // GET /api/branches
router.put("/:id", branchController.updateBranch); // PUT /api/branches/:id

export default router;
