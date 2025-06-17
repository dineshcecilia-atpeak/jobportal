import { query } from "../db";
import { CompanyProfile } from "../types/companyProfile";

export const getProfiles = async (): Promise<CompanyProfile[]> => {
  const { rows } = await query("SELECT * FROM company_profile");
  return rows;
};

export const createProfile = async (profileData: CompanyProfile): Promise<CompanyProfile> => {
  const { company_id, location, profile_pic, website, company_description, industry_type } = profileData;
  const { rows } = await query(
    `INSERT INTO company_profile (company_id, location, profile_pic, website, company_description, industry_type) 
     VALUES ($1, $2, $3, $4, $5, $6) RETURNING *`,
    [company_id, location, profile_pic, website, company_description, industry_type]
  );
  return rows[0];
};
export const getProfileById = async (companyId: number): Promise<CompanyProfile | null> => {
  const { rows } = await query("SELECT * FROM company_profile WHERE company_id = $1", [companyId]);
  return rows[0] || null;
};


export const updateProfile = async (
  companyId: number,
  profileData: Partial<CompanyProfile>
): Promise<CompanyProfile | null> => {
  const { location, profile_pic, website, company_description, industry_type } = profileData;
  const { rows } = await query(
    `UPDATE company_profile 
     SET location = $1, profile_pic = $2, website = $3, 
         company_description = $4, industry_type = $5, updated_at = CURRENT_TIMESTAMP
     WHERE company_id = $6 RETURNING *`,
    [location, profile_pic, website, company_description, industry_type, companyId]
  );
  return rows[0] || null;
};

export const deleteProfile = async (companyId: number): Promise<boolean> => {
  const { rowCount } = await query("DELETE FROM company_profile WHERE company_id = $1", [companyId]);
  if (!rowCount) {
    return false; // No rows deleted, profile not found
  }
  return rowCount > 0;
};

export const searchProfiles = async (term: string): Promise<CompanyProfile[]> => {
  const { rows } = await query(
    `SELECT * FROM company_profile 
     WHERE location ILIKE $1 OR website ILIKE $1 OR company_description ILIKE $1`,
    [`%${term}%`]
  );
  return rows;
};
