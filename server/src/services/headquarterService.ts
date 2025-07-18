import db from "../db";
import { HeadquarterCompany } from "../types/headquarterCompany";

// Add HQ and map branches
export const addHeadquarter = async (data: HeadquarterCompany) => {
  const query = `
    INSERT INTO headquarter_company 
    (hq_name, hq_address, hq_contact)
    VALUES ($1, $2, $3)
    RETURNING *;
  `;
  const values = [data.hq_name, data.hq_address, data.hq_contact];
  const result = await db.query(query, values);
  const newHQ = result.rows[0];

  // Insert HQ → branch mappings
  if (data.branch_company_ids && Array.isArray(data.branch_company_ids)) {
    for (const companyId of data.branch_company_ids) {
      await db.query(
        `INSERT INTO hq_branch_map (hq_id, company_id) VALUES ($1, $2) ON CONFLICT DO NOTHING`,
        [newHQ.hq_id, companyId]
      );
    }
  }

  return newHQ;
};

export const getHeadquarterById = async (hqId: number) => {
  const result = await db.query(
    `SELECT * FROM headquarter_company WHERE hq_id = $1`,
    [hqId]
  );
  return result.rows[0];
};

export const updateHeadquarter = async (hqId: number, data: any) => {
  const query = `
    UPDATE headquarter_company 
    SET hq_name = $1, hq_address = $2, hq_contact = $3, updated_at = NOW()
    WHERE hq_id = $4 
    RETURNING *;
  `;
  const values = [data.hq_name, data.hq_address, data.hq_contact, hqId];
  const result = await db.query(query, values);
  return result.rows[0];
};

export const deleteHeadquarter = async (hqId: number) => {
  await db.query(`DELETE FROM headquarter_company WHERE hq_id = $1`, [hqId]);
};

export const getHeadquarterWithBranchStats = async (hqId: number) => {
  const query = `
    SELECT
      hq.hq_id,
      hq.hq_name,
      COUNT(cp.company_id) AS number_of_branches,
      COUNT(CASE WHEN cp.branch_status = 'pending' THEN 1 END) AS pending_branches
    FROM headquarter_company hq
    LEFT JOIN company_profile cp ON cp.hq_id = hq.hq_id
    WHERE hq.hq_id = $1
    GROUP BY hq.hq_id, hq.hq_name;
  `;
  const result = await db.query(query, [hqId]);
  return result.rows[0];
};
