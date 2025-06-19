export interface CompanyProfile {
  company_id: number;
  company_name: string;
  industry_type: string[];          // ✅ Array of selected industry types
  total_employees: number;
  recurring_revenue: number;        // Assuming this is a numeric value (monthly/yearly revenue)
  profile_pic: string;
  website: string;
  company_description: string;
  achievements?: string;               // Optional (string or comma-separated list)
  linkedin_url?: string;
  twitter_url?: string;
  created_at?: string;
  updated_at?: string;
}
