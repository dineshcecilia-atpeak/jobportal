import { query } from "../db";
import { CompanyProfile } from "../types/companyProfile";

// Get all profiles
export const getProfiles = async (): Promise<CompanyProfile[]> => {
  const { rows } = await query("SELECT * FROM company_profile");
  return rows;
};

// Create a new profile
// Create a new profile
export const createProfile = async (profileData: CompanyProfile): Promise<CompanyProfile> => {
  const {
    company_id,
    company_name,
    industry_type,
    total_employees,
    recurring_revenue,
    profile_pic,
    website,
    company_description,
    address,
    country,
    state,
    city,
    achievements,
    linkedin_url,
    twitter_url
  } = profileData;

  const { rows } = await query(
    `INSERT INTO company_profile (
      company_id,
      company_name,
      industry_type,
      total_employees,
      recurring_revenue,
      profile_pic,
      website,
      company_description,
      address,
      country,
      state,
      city,
      achievements,
    linkedin_url,
    twitter_url
    ) VALUES (
      $1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12,$13, $14, $15
    )
    RETURNING *`,
    [
      company_id,
      company_name,
      industry_type,
      total_employees,
      recurring_revenue,
      profile_pic,
      website,
      company_description,
      address,
      country,
      state,
      city,
      achievements,
    linkedin_url,
    twitter_url
    ]
  );

  return rows[0];
};


// Get profile by ID
export const getProfileById = async (companyId: number): Promise<CompanyProfile | null> => {
  const { rows } = await query("SELECT * FROM company_profile WHERE company_id = $1", [companyId]);
  return rows[0] || null;
};

// Update profile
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
    recurring_revenue = existing.recurring_revenue,
    profile_pic = existing.profile_pic,
    website = existing.website,
    company_description = existing.company_description,
    address = existing.address,
    country = existing.country,
    state = existing.state,
    city = existing.city,
    achievements = existing.achievements,
    linkedin_url = existing.linkedin_url,
    twitter_url = existing.twitter_url
  } = profileData;

  const { rows } = await query(
    `UPDATE company_profile 
     SET company_name = $1,
         industry_type = $2,
         total_employees = $3,
         recurring_revenue = $4,
         profile_pic = $5,
         website = $6,
         company_description = $7,
         address = $8,
         country = $9,
         state = $10,
         city = $11,
         achievements = $12,
         linkedin_url = $13,
         twitter_url = $14,
         updated_at = CURRENT_TIMESTAMP
     WHERE company_id = $15
     RETURNING *`,
    [
      company_name,
      industry_type,
      total_employees,
      recurring_revenue,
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
