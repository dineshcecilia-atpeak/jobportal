import express from "express";
import * as headquarterController from "../controllers/headquarterController";

const router = express.Router();

router.post("/", headquarterController.createHeadquarter);
router.get("/hq/:hqId", headquarterController.getHeadquarterById);
router.get("/branches/:hqId", headquarterController.listBranchesByHeadquarter);
router.get("/stats/:hqId", headquarterController.getHeadquarterStats);
router.put("/:hqId", headquarterController.updateHeadquarter);
router.delete("/:hqId", headquarterController.deleteHeadquarter);
router.get("/:companyId", headquarterController.listHeadquarters); // keep this last to avoid route collision

export default router;
