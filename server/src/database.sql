-- Create database
CREATE DATABASE jobportal;

-- Table: company_login
CREATE TABLE company_login (
    company_id INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    email TEXT UNIQUE NOT NULL,
    password TEXT NOT NULL
);

-- Enum for industry types (if only one is allowed)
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

-- Table: company_profile
CREATE TABLE company_profile (
    company_id INT PRIMARY KEY REFERENCES company_login(company_id),
    company_name TEXT NOT NULL,
    industry_type industry_type_enum[], -- ARRAY of enum values
    total_employees INT,
    recurring_revenue NUMERIC,
    profile_pic TEXT,
    website TEXT,
    company_description TEXT,
    address TEXT,
    city TEXT,
    state TEXT,
    country TEXT,
    achievements TEXT[], -- array of strings
    linkedin_url TEXT,
    twitter_url TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Auto-update 'updated_at' on change
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
   NEW.updated_at = NOW();
   RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Trigger
CREATE TRIGGER set_updated_at
BEFORE UPDATE ON company_profile
FOR EACH ROW
EXECUTE FUNCTION update_updated_at_column();
