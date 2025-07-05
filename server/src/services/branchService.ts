import { query } from "../db";
import { Branch } from "../types/branch";

// Existing updateBranch here (keep as is)

export const updateBranch = async (
  branchId: string,
  updateData: Partial<Branch>
): Promise<Branch | null> => {
  const sql = `
    UPDATE branches
    SET
      name = COALESCE($2, name),
      city = COALESCE($3, city),
      state = COALESCE($4, state),
      address = COALESCE($5, address),
      manager = COALESCE($6, manager),
      employees = COALESCE($7, employees),
      password = COALESCE($8, password)
    WHERE branch_id = $1
    RETURNING *;
  `;

  const values = [
    branchId,
    updateData.name || null,
    updateData.city || null,
    updateData.state || null,
    updateData.address || null,
    updateData.manager || null,
    updateData.employees || null,
    updateData.password || null,
  ];

  const result = await query(sql, values);

  if (result.rowCount === 0) {
    return null;
  }

  return result.rows[0];
};


// Add this function to fix your error:
export const getBranches = async (companyId: string): Promise<Branch[]> => {
  const sql = `SELECT * FROM branches WHERE company_id = $1 ORDER BY created_at DESC;`;
  const result = await query(sql, [companyId]);
  return result.rows;
};


// If you also have createBranch, add it here as well:
export const createBranch = async (branchData: Branch): Promise<Branch> => {
  const {
    branchId,
    name,
    city,
    state,
    address,
    manager,
    employees,
    password,
    companyId,
  } = branchData;

  const sql = `
    INSERT INTO branches 
      (branch_id, name, city, state, address, manager, employees, password, company_id)
    VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)
    RETURNING *;
  `;

  const values = [
    branchId,
    name,
    city,
    state,
    address,
    manager,
    employees,
    password,
    companyId,
  ];

  const result = await query(sql, values);
  return result.rows[0];
};
