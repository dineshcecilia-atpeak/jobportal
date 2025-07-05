import { Request, Response } from "express";
import * as branchService from "../services/branchService";

export const createBranch = async (req: Request, res: Response) => {
  try {
    const branchData = req.body;
    const newBranch = await branchService.createBranch(branchData);
    res.status(201).json({ success: true, branch: newBranch });
  } catch (err: any) {
    console.error("Error in createBranch:", err);
    res.status(500).json({ success: false, error: err.message });
  }
};

export const getBranches = async (req: Request, res: Response) => {
  try {
    const { company_id } = req.query;
    if (!company_id) {
      return res.status(400).json({ success: false, error: "Missing company_id" });
    }

    const branches = await branchService.getBranches(String(company_id));
    res.json(branches);
  } catch (error: any) {
    console.error("Error fetching branches:", error);
    res.status(500).json({ success: false, error: "Internal Server Error" });
  }
};

export const updateBranch = async (req: Request, res: Response) => {
  try {
    const branchId = req.params.id; // Use string directly, no parseInt

    // Validate presence
    if (!branchId) {
      return res.status(400).json({ success: false, error: "Missing branch ID" });
    }

    const updateData = req.body;

    const updatedBranch = await branchService.updateBranch(branchId, updateData);

    if (!updatedBranch) {
      return res.status(404).json({ success: false, error: "Branch not found" });
    }

    res.json({ success: true, branch: updatedBranch });
  } catch (err: any) {
    console.error("Error in updateBranch:", err);
    res.status(500).json({ success: false, error: err.message });
  }
};

