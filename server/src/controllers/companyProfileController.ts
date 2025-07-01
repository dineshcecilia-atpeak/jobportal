import { Request, Response } from "express";
import * as profileService from "../services/companyProfileService";
import pool from "../db";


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
    const profileResult = await pool.query("SELECT * FROM company_profile WHERE company_id = $1", [id]);

    if (profileResult.rows.length === 0) {
      return res.status(404).json({ error: "Company not found" });
    }

    const photoResult = await pool.query(
      "SELECT photo_url FROM company_photos WHERE company_id = $1",
      [id]
    );

    const profile = profileResult.rows[0];
    profile.company_photos = photoResult.rows;

    // ✨ Fix malformed JSON or comma-separated strings
    if (typeof profile.achievements === "string") {
      try {
        profile.achievements = JSON.parse(profile.achievements);
      } catch {
        profile.achievements = profile.achievements.split(",").map((item: string) =>
          item.replace(/^["{]+|["}]+$/g, "").trim()
        );
      }
    }

    res.json(profile);
  } catch (err) {
    console.error("Error fetching profile:", err);
    res.status(500).json({ error: "Server error" });
  }
};


export const createProfile = async (req: Request, res: Response) => {
  try {
    const newProfile = await profileService.createProfile(req.body);
    res.status(201).json(newProfile);
  } catch (err) {
    console.error("Error creating profile:", err);
    res.status(500).json({ message: "Internal Server Error" });
  }
};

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