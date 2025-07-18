export interface CompanyProfile {
  company_id: number;
  company_name: string;
  branch_name?: string; 
  industry_type: string[];
  company_description: string;
  website: string;
  achievements?: string;
  linkedin_url?: string;
  twitter_url?: string;
  created_at?: string;
  updated_at?: string;
  branch_status?: string;  
  
  // Location & Contact
  country?: string;
  state?: string;
  city?: string;
  address?: string;
  pin_code?: string;
  contact_email?: string;
  contact_number?: string;
  manager_name?: string;
  company_contact_person?: string;

  // Photos (fetched separately)
  profile_pic_url?: string;           // From company_profile_pictures
  company_photos?: string[];          // From company_photos
}
