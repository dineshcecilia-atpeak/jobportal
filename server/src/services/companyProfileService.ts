import { query } from "../db";
import { CompanyProfile } from "../types/companyProfile";

// Get all profiles
export const getProfiles = async (): Promise<CompanyProfile[]> => {
  const { rows } = await query("SELECT * FROM company_profile");
  return rows;
};

// Create a new profile
export const createProfile = async (profileData: CompanyProfile): Promise<CompanyProfile> => {
  const {
    company_id,
    company_name,
    industry_type,
    total_employees,
    profile_pic,
    website,
    company_description,
    address,
    country,
    state,
    city,
    achievements,
    linkedin_url,
    twitter_url,
    cin_number,
    gst_number
  } = profileData;

  const { rows } = await query(
    `INSERT INTO company_profile (
      company_id,
      company_name,
      industry_type,
      total_employees,
      profile_pic,
      website,
      company_description,
      address,
      country,
      state,
      city,
      achievements,
      linkedin_url,
      twitter_url,
      cin_number,
      gst_number
    ) VALUES (
      $1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12,
      $13, $14, $15, $16, $17
    )
    RETURNING *`,
    [
      company_id,
      company_name,
      industry_type,
      total_employees,
      profile_pic,
      website,
      company_description,
      address,
      country,
      state,
      city,
      achievements,
      linkedin_url,
      twitter_url,
      cin_number,
      gst_number
    ]
  );

  return rows[0];
};

// Get profile by ID and include company photos
export const getProfileById = async (companyId: number): Promise<CompanyProfile | null> => {
  const profileResult = await query("SELECT * FROM company_profile WHERE company_id = $1", [companyId]);
  const profile = profileResult.rows[0];
  if (!profile) return null;

  const photoResult = await query(
    "SELECT photo_url FROM company_photos WHERE company_id = $1",
    [companyId]
  );
  const company_photos = photoResult.rows.map((row) => row.photo_url);

  return {
    ...profile,
    company_photos
  };
};

// Update profile
export const updateProfile = async (
  companyId: number,
  profileData: Partial<CompanyProfile>
): Promise<CompanyProfile | null> => {
  const existing = await getProfileById(companyId);
  if (!existing) return null;

  const {
    company_name = existing.company_name,
    industry_type = existing.industry_type,
    total_employees = existing.total_employees,
    profile_pic = existing.profile_pic,
    website = existing.website,
    company_description = existing.company_description,
    address = existing.address,
    country = existing.country,
    state = existing.state,
    city = existing.city,
    achievements = existing.achievements,
    linkedin_url = existing.linkedin_url,
    twitter_url = existing.twitter_url,
    cin_number = existing.cin_number,
    gst_number = existing.gst_number
  } = profileData;

  const { rows } = await query(
    `UPDATE company_profile 
     SET company_name = $1,
         industry_type = $2,
         total_employees = $3,
         profile_pic = $4,
         website = $5,
         company_description = $6,
         address = $7,
         country = $8,
         state = $9,
         city = $10,
         achievements = $11,
         linkedin_url = $12,
         twitter_url = $13,
         cin_number = $14,
         gst_number = $15,
         updated_at = CURRENT_TIMESTAMP
     WHERE company_id = $16
     RETURNING *`,
    [
      company_name,
      industry_type,
      total_employees,
      profile_pic,
      website,
      company_description,
      address,
      country,
      state,
      city,
      achievements,
      linkedin_url,
      twitter_url,
      cin_number,
      gst_number,
      companyId
    ]
  );

  return rows[0] || null;
};

// Delete profile
export const deleteProfile = async (companyId: number): Promise<boolean> => {
  const { rowCount } = await query("DELETE FROM company_profile WHERE company_id = $1", [companyId]);
  return rowCount > 0;
};

// Search profiles
export const searchProfiles = async (term: string): Promise<CompanyProfile[]> => {
  const { rows } = await query(
    `SELECT * FROM company_profile 
     WHERE company_name ILIKE $1 OR
           website ILIKE $1 OR
           company_description ILIKE $1 OR
           city ILIKE $1 OR
           state ILIKE $1 OR
           country ILIKE $1`,
    [`%${term}%`]
  );
  return rows;
};
