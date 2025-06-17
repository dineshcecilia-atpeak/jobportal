CREATE DATABASE jobportal ;
CREATE TABLE company_login (
    company_id INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    email TEXT UNIQUE NOT NULL,
    password TEXT NOT NULL
);
-- Create ENUM type for industry_type
CREATE TYPE industry_type_enum AS ENUM (
  'Information Technology (IT)',
  'Software Development',
  'Artificial Intelligence / Machine Learning',
  'Telecommunications',
  'Finance / FinTech',
  'Banking & Insurance',
  'Healthcare',
  'Pharmaceuticals',
  'E-commerce',
  'Retail / Consumer Goods',
  'Manufacturing',
  'Automotive',
  'Aerospace & Defense',
  'Construction / Real Estate',
  'Education / EdTech',
  'Media & Entertainment',
  'Travel & Hospitality',
  'Logistics & Supply Chain',
  'Agriculture / AgriTech',
  'Renewable Energy / Environment',
  'Legal Services',
  'Consulting & Business Services',
  'Non-Profit / NGO',
  'Cybersecurity',
  'Blockchain / Web3',
  'Other'
);


-- Create the company_profile table
CREATE TABLE company_profile (
    company_id INT PRIMARY KEY REFERENCES company_login(company_id),
    location TEXT,
    profile_pic TEXT,
    website TEXT,
    company_description TEXT,
    industry_type industry_type_enum,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create function to auto-update updated_at
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
   NEW.updated_at = NOW();
   RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Attach the trigger to company_profile table
CREATE TRIGGER set_updated_at
BEFORE UPDATE ON company_profile
FOR EACH ROW
EXECUTE FUNCTION update_updated_at_column();
