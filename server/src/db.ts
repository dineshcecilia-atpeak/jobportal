// server/src/db1.ts
import { Pool } from "pg";

const pool = new Pool({
  user: "postgres",
  password: "1234",
  host: "localhost",
  port: 5432,
  database: "jobportal",
});

export default pool; 
export const query = (text: string, params?: any[]) => {
  return pool.query(text, params);
};
