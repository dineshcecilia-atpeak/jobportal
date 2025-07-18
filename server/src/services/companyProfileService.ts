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

export const getBranchesForHeadquarter = async (hqId: number) => {
  // Get all company_ids mapped to this headquarter
  const hqResult = await query(
    "SELECT company_id FROM hq_branch_map WHERE hq_id = $1",
    [hqId]
  );

  if (hqResult.rows.length === 0) return [];

  const companyIds = hqResult.rows.map((row) => row.company_id);

  // Fetch profiles of all those branches
  const branchesResult = await query(
    `SELECT * FROM company_profile WHERE company_id = ANY($1)`,
    [companyIds]
  );

  return branchesResult.rows.map((row) => ({
    name: row.branch_name || "Unnamed Branch",
    status: row.branch_status || "pending",
    details: {
      branch_name: row.branch_name,
      company_name: row.company_name,
      manager_name: row.manager_name,
      company_description: row.company_description,
      address: row.address,
      city: row.city,
      state: row.state,
      contact_number: row.contact_number,
      contact_email: row.contact_email,
      website: row.website,
      linkedin_url: row.linkedin_url,
      twitter_url: row.twitter_url,
    },
  }));
};


export const updateBranchStatus = async (
  hqId: number,
  branchName: string,
  status: string
): Promise<number> => {
  // Find all company_ids linked to this headquarter
  const hqResult = await query(
    "SELECT company_id FROM hq_branch_map WHERE hq_id = $1",
    [hqId]
  );

  if (hqResult.rows.length === 0) return 0;

  const companyIds = hqResult.rows.map(row => row.company_id);

  // Update branch_status for the branch with matching company_id and branch_name
  const result = await query(
    `UPDATE company_profile
     SET branch_status = $1, updated_at = NOW()
     WHERE company_id = ANY($2) AND branch_name = $3`,
    [status, companyIds, branchName]
  );

  return result.rowCount;
};
