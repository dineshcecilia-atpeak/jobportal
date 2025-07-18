import { Request, Response } from "express";
import * as profileService from "../services/companyProfileService";
import pool from "../db";


// Get all company profiles
export const getProfiles = async (_req: Request, res: Response) => {
  try {
    const profiles = await profileService.getProfiles();
    res.status(200).json(profiles);
  } catch (err) {
    console.error("Error fetching profiles:", err);
    res.status(500).json({ message: "Internal Server Error" });
  }
};

export const getProfileById = async (req: Request, res: Response) => {
  const { id } = req.params;

  try {
    const profileResult = await pool.query(
      "SELECT * FROM company_profile WHERE company_id = $1",
      [id]
    );

    if (profileResult.rows.length === 0) {
      return res.status(404).json({ error: "Company not found" });
    }

    const profile = profileResult.rows[0];

    // Fetch company_photos
    const photoResult = await pool.query(
      "SELECT photo_url FROM company_photos WHERE company_id = $1",
      [id]
    );
    profile.company_photos = photoResult.rows.map((row) => row.photo_url);

    const profilePicResult = await pool.query(
      "SELECT profile_pic_url FROM company_profile_pictures WHERE company_id = $1 ORDER BY uploaded_at DESC LIMIT 1",
      [id]
    );
    if (profilePicResult.rows.length > 0) {
      profile.profile_pic = profilePicResult.rows[0].profile_pic_url;
    }

    // Normalize achievements
    if (typeof profile.achievements === "string") {
      try {
        profile.achievements = JSON.parse(profile.achievements);
      } catch {
        profile.achievements = profile.achievements
          .split(",")
          .map((item: string) => item.replace(/^["{]+|["}]+$/g, "").trim());
      }
    }

    res.json(profile);
  } catch (err) {
    console.error("Error fetching profile:", err);
    res.status(500).json({ error: "Server error" });
  }
};

// Create new profile
export const createProfile = async (req: Request, res: Response) => {
  try {
    const newProfile = await profileService.createProfile(req.body);
    res.status(201).json(newProfile);
  } catch (err) {
    console.error("Error creating profile:", err);
    res.status(500).json({ message: "Internal Server Error" });
  }
};

// Update profile
export const updateProfile = async (req: Request, res: Response) => {
  try {
    const companyId = parseInt(req.params.id);
    console.log("Update Payload:", req.body);

    const { industry_type } = req.body;

    if (industry_type && !Array.isArray(industry_type)) {
      return res.status(400).json({ error: "industry_type must be an array" });
    }

    const updated = await profileService.updateProfile(companyId, req.body);
    if (!updated) return res.status(404).json({ message: "Profile not found" });

    res.status(200).json(updated);
  } catch (err) {
    console.error("Error updating profile:", err);
    res.status(500).json({ message: "Internal Server Error" });
  }
};

// Delete profile
export const deleteProfile = async (req: Request, res: Response) => {
  try {
    const companyId = parseInt(req.params.id);
    const deleted = await profileService.deleteProfile(companyId);
    if (!deleted) return res.status(404).json({ message: "Profile not found" });
    res.status(204).send();
  } catch (err) {
    console.error("Error deleting profile:", err);
    res.status(500).json({ message: "Internal Server Error" });
  }
};

// Search profiles
export const searchProfiles = async (req: Request, res: Response) => {
  try {
    const term = req.query.q as string;
    const results = await profileService.searchProfiles(term);
    res.status(200).json(results);
  } catch (err) {
    console.error("Error searching profiles:", err);
    res.status(500).json({ message: "Internal Server Error" });
  }
};

export const getBranchesForHeadquarter = async (req: Request, res: Response) => {
  const { hqId } = req.params;

  try {
const branches = await profileService.getBranchesForHeadquarter(Number(hqId));
    res.status(200).json(branches);
  } catch (error) {
    console.error("Error fetching branches for HQ:", error);
    res.status(500).json({ error: "Failed to fetch branches" });
  }
};


export const updateBranchStatus = async (req: Request, res: Response) => {
  const { hqId, branchName, status } = req.body;

  console.log("Received Payload:", req.body);

  if (!hqId || !branchName || !status) {
    return res.status(400).json({ message: "hqId, branchName, and status are required" });
  }

  try {
    const updatedCount = await profileService.updateBranchStatus(hqId, branchName, status);
    if (updatedCount === 0) {
      return res.status(404).json({ message: "Branch not found" });
    }

    res.status(200).json({ message: "Branch status updated successfully" });
  } catch (err) {
    console.error("Error updating branch status:", err);
    res.status(500).json({ message: "Failed to update branch status" });
  }
};
