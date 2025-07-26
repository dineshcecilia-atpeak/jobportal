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

-- Table: headquarter_company
CREATE TABLE public.headquarter_company (
    hq_id SERIAL PRIMARY KEY,
    hq_name TEXT NOT NULL,
    hq_address TEXT NOT NULL,
    hq_contact TEXT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Table: company_profile
CREATE TABLE public.company_profile (
    company_id INTEGER PRIMARY KEY,
    website TEXT,
    company_description TEXT,
    industry_type TEXT[],
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    country TEXT,
    company_name TEXT NOT NULL DEFAULT 'Unnamed Company',
    address TEXT,
    city TEXT,
    state TEXT,
    achievements TEXT,
    linkedin_url TEXT,
    twitter_url TEXT,
    company_contact_person VARCHAR(100),
    manager_name VARCHAR(100),
    contact_number VARCHAR(20),
    contact_email VARCHAR(100),
    pin_code VARCHAR(10),
    branch_name TEXT,
    branch_status VARCHAR(20) DEFAULT 'pending',
    CONSTRAINT company_profile_company_id_fkey FOREIGN KEY (company_id) REFERENCES company_login(company_id)
);

-- Table: branches
CREATE TABLE public.branches (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    username VARCHAR(50) NOT NULL UNIQUE,
    password TEXT NOT NULL,
    manager VARCHAR(100),
    contact_person_number VARCHAR(20),
    contact_email VARCHAR(100),
    profile_pic TEXT,
    branch_photos TEXT[],
    country VARCHAR(50),
    state VARCHAR(50),
    city VARCHAR(50),
    address TEXT,
    is_active BOOLEAN DEFAULT TRUE,
    company_id INTEGER NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT branches_company_id_fkey FOREIGN KEY (company_id) REFERENCES company_login(company_id) ON DELETE CASCADE
);

-- Table: company_photos
CREATE TABLE public.company_photos (
    id SERIAL PRIMARY KEY,
    company_id INTEGER,
    photo_url TEXT NOT NULL,
    uploaded_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT company_photos_company_id_fkey FOREIGN KEY (company_id) REFERENCES company_profile(company_id) ON DELETE CASCADE
);

-- Table: company_profile_pictures
CREATE TABLE public.company_profile_pictures (
    id SERIAL PRIMARY KEY,
    company_id INTEGER,
    profile_pic_url TEXT NOT NULL,
    uploaded_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT company_profile_pictures_company_id_fkey FOREIGN KEY (company_id) REFERENCES company_profile(company_id) ON DELETE CASCADE
);

-- Table: hq_branch_map
CREATE TABLE public.hq_branch_map (
    hq_id INTEGER NOT NULL,
    company_id INTEGER NOT NULL,
    PRIMARY KEY (hq_id, company_id),
    CONSTRAINT hq_branch_map_hq_id_fkey FOREIGN KEY (hq_id) REFERENCES headquarter_company(hq_id) ON DELETE CASCADE,
    CONSTRAINT hq_branch_map_company_id_fkey FOREIGN KEY (company_id) REFERENCES company_profile(company_id) ON DELETE CASCADE
);

-- Table: users
CREATE TABLE public.users (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) NOT NULL UNIQUE,
    password TEXT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Table: reviews
CREATE TABLE public.reviews (
    id SERIAL PRIMARY KEY,
    user_id INTEGER NOT NULL,
    company_id INTEGER NOT NULL,
    rating INTEGER NOT NULL CHECK (rating >= 1 AND rating <= 5),
    comment TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    sentiment VARCHAR(10),
    summary TEXT,
    CONSTRAINT reviews_user_id_fkey FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    CONSTRAINT reviews_company_id_fkey FOREIGN KEY (company_id) REFERENCES company_profile(company_id) ON DELETE CASCADE
);
