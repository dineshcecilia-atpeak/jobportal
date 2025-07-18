import { Request, Response } from "express";
import * as headquarterService from "../services/headquarterService";
import db from "../db";

// Create HQ
export const createHeadquarter = async (req: Request, res: Response) => {
  try {
    const data = req.body;
    const newHQ = await headquarterService.addHeadquarter(data);
    res.status(201).json(newHQ);
  } catch (err) {
    console.error("HQ Create Error:", err);
    res.status(500).json({ message: "Failed to create headquarters" });
  }
};

// Get HQ by ID
export const getHeadquarterById = async (req: Request, res: Response) => {
  try {
    const hqId = Number(req.params.hqId);
    const hq = await headquarterService.getHeadquarterById(hqId);
    if (!hq) {
      return res.status(404).json({ message: "Headquarter not found" });
    }
    res.status(200).json(hq);
  } catch (err) {
    console.error("Fetch HQ by ID error:", err);
    res.status(500).json({ message: "Failed to fetch headquarter" });
  }
};

// List HQs mapped to a specific branch
export const listHeadquarters = async (req: Request, res: Response) => {
  try {
    const companyId = Number(req.params.companyId);
    const result = await db.query(
      `SELECT DISTINCT hq.* 
       FROM headquarter_company hq
       JOIN hq_branch_map map ON hq.hq_id = map.hq_id
       WHERE map.company_id = $1
       ORDER BY hq.created_at DESC`,
      [companyId]
    );
    res.status(200).json(result.rows);
  } catch (err) {
    console.error("HQ Fetch Error:", err);
    res.status(500).json({ message: "Failed to fetch headquarters" });
  }
};

// Update HQ
export const updateHeadquarter = async (req: Request, res: Response) => {
  try {
    const hqId = Number(req.params.hqId);
    const data = req.body;
    const updated = await headquarterService.updateHeadquarter(hqId, data);
    res.status(200).json(updated);
  } catch (err) {
    console.error("Update HQ error:", err);
    res.status(500).json({ message: "Failed to update HQ" });
  }
};

// Delete HQ
export const deleteHeadquarter = async (req: Request, res: Response) => {
  try {
    const hqId = Number(req.params.hqId);
    await headquarterService.deleteHeadquarter(hqId);
    res.status(204).send();
  } catch (err) {
    console.error("Delete HQ error:", err);
    res.status(500).json({ message: "Failed to delete HQ" });
  }
};

// List branches under an HQ
export const listBranchesByHeadquarter = async (req: Request, res: Response) => {
  try {
    const hqId = Number(req.params.hqId);
    const result = await db.query(
      `SELECT cp.company_id, cp.branch_name, cp.company_name 
       FROM company_profile cp
       JOIN hq_branch_map map ON cp.company_id = map.company_id
       WHERE map.hq_id = $1`,
      [hqId]
    );
    res.status(200).json(result.rows);
  } catch (err) {
    console.error("Fetch branches error:", err);
    res.status(500).json({ message: "Failed to fetch branches" });
  }
};

// Get HQ stats (number_of_branches, pending_branches)
export const getHeadquarterStats = async (req: Request, res: Response) => {
  try {
    const hqId = Number(req.params.hqId);
    const stats = await headquarterService.getHeadquarterWithBranchStats(hqId);

    if (!stats) {
      return res.status(404).json({ message: "Headquarter not found" });
    }

    res.status(200).json(stats);
  } catch (error) {
    console.error("Error fetching HQ stats:", error);
    res.status(500).json({ message: "Server error" });
  }
};
