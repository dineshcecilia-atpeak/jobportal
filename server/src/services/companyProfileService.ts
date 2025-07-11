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
    branch_name,
    company_name,
    industry_type,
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
    manager_name,
    contact_number,
    contact_email,
    pin_code
  } = profileData;

  // Convert achievements to string if it's an array
  const achievementText =
    Array.isArray(achievements) ? achievements.join(", ") : achievements;

  const { rows } = await query(
    `INSERT INTO company_profile (
      company_id, company_name, branch_name, industry_type, profile_pic, website,
      company_description, address, country, state, city, achievements,
      linkedin_url, twitter_url, manager_name, contact_number,
      contact_email, pin_code
    ) VALUES (
      $1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11,
    $12, $13, $14, $15, $16, $17, $18
    )
    RETURNING *`,
    [
      company_id,
      company_name,
      branch_name,
      industry_type,
      profile_pic,
      website,
      company_description,
      address,
      country,
      state,
      city,
      achievementText,
      linkedin_url,
      twitter_url,
      manager_name,
      contact_number,
      contact_email,
      pin_code
    ]
  );

  return rows[0];
};

// Get profile by ID and company photos
export const getProfileById = async (companyId: number): Promise<CompanyProfile | null> => {
  const profileResult = await query("SELECT * FROM company_profile WHERE company_id = $1", [companyId]);
  const profile = profileResult.rows[0];
  if (!profile) return null;

  const photoResult = await query("SELECT photo_url FROM company_photos WHERE company_id = $1", [companyId]);
  const company_photos = photoResult.rows.map(row => row.photo_url);

  return {
    ...profile,
    company_photos
  };
};

// Update profile
export const updateProfile = async (id: number, data: any): Promise<any> => {
  const {
    company_name,
    branch_name,
    website,
    industry_type,
    achievements,
    company_description,
    country,
    address,
    city,
    state,
    linkedin_url,
    twitter_url,
    company_contact_person,
    manager_name,
    contact_number,
    contact_email,
    pin_code
  } = data;

  // Ensure achievements is a string
  const achievementText =
    Array.isArray(achievements) ? achievements.join(", ") : achievements;

  const queryText = `
   UPDATE company_profile SET
    company_name = $1,
    branch_name = $2,
    website = $3,
    industry_type = $4::text[],
    achievements = $5,
    company_description = $6,
    country = $7,
    address = $8,
    city = $9,
    state = $10,
    linkedin_url = $11,
    twitter_url = $12,
    company_contact_person = $13,
    manager_name = $14,
    contact_number = $15,
    contact_email = $16,
    pin_code = $17,
    updated_at = NOW()
  WHERE company_id = $18
  RETURNING *;
`;

  const result = await query(queryText, [
    company_name,
    branch_name,
    website,
    industry_type,
    achievementText,
    company_description,
    country,
    address,
    city,
    state,
    linkedin_url,
    twitter_url,
    company_contact_person,
    manager_name,
    contact_number,
    contact_email,
    pin_code,
    id,
  ]);

  return result.rows[0];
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
