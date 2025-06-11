// =====FILE COMMENT BEGINS=====
//  1. Developer Name: Kashyap Kotak
//  2. Developer Email ID: kashyap@quixilinx.com
//  3. File Description: Main Express app entry point configuring middleware, connecting to MongoDB, and mounting route handlers.
//  4. Routes Mounted:
//     1. /api/auth - Authentication routes
//     2. /api/jobs - Job related routes (not shown here)
//     3. /api/applications - Application related routes (not shown here)
//  5. Date Created: 04/06/2025
//  6. Date Modified: 04/06/2025
//  7. Version number: 1.0
//  8. Current version Developer Name: Kashyap Kotak
//  9. Current version Developer Email ID: kashyap@quixilinx.com
// 10. Current version description: Basic server setup and routing.
// =====FILE COMMENT ENDS======

import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { authRoutes } from './routes/index.js';
import { createClient } from '@supabase/supabase-js';

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

// Create Supabase client and optionally make it available globally
const supabase = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_SERVICE_ROLE_KEY);
app.set('supabase', supabase);

// Mount routes
app.use('/api/auth', authRoutes);

app.listen(process.env.PORT || 5000, () =>
  console.log(`Server running on port ${process.env.PORT || 5000}`)
);
