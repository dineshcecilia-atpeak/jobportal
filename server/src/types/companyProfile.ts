export interface CompanyProfile {
  company_id: number;
  company_name: string;
  industry_type: string[];
  total_employees: number;
  profile_pic: string;
  website: string;
  company_description: string;
  achievements?: string;
  linkedin_url?: string;
  twitter_url?: string;
  created_at?: string;
  updated_at?: string;


  cin_number?: string;
  gst_number?: string;


  company_photos?: string[];
}
