// =====FILE COMMENT BEGINS=====
//  1. Developer Name: Kashyap Kotak
//  2. Developer Email ID: kashyap@quixilinx.com
//  3. File Description: Mongoose schema and model for User authentication data including email, password (hashed), and role.
//  4. Exports User model to be used in authentication and user management.
//  5. Date Created: 04-06-2025
//  6. Date Modified: 04-06-2025
//  7. Version number: 1.0
//  8. Current version Developer Name: Kashyap Kotak
//  9. Current version Developer Email ID: kashyap@quixilinx.com
// 10. Current version description: Created User schema with password hashing expected externally.
// =====FILE COMMENT ENDS======

import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
  email: { type: String, unique: true, required: true },
  password: { type: String, required: true }, // hashed password
  role: { type: String, enum: ['admin', 'employer', 'applicant'], default: 'applicant' },
}, { timestamps: true });

export default mongoose.model('User', userSchema);
