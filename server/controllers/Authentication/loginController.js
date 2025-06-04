// =====FILE COMMENT BEGINS=====
//  1. Developer Name: Kashyap Kotak
//  2. Developer Email ID: kashyap@quixilinx.com
//  3. File Description: Controller handling the login logic. Validates incoming user credentials, compares password hashes, generates JWT tokens, and sends response.
//  4. Functions:
//     1. loginUser - Async function that accepts request and response objects, performs login validation and response.
//  5. Date Created: 04/06/2025
//  6. Date Modified: 04/06/2025
//  7. Version number: 1.0
//  8. Current version Developer Name: Kashyap Kotak
//  9. Current version Developer Email ID: kashyap@quixilinx.com
// 10. Current version description: Extracted login logic from route to controller function for modularity.
// =====FILE COMMENT ENDS======

import User from '../models/User';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

async function loginUser(req, res) {
  const { email, password } = req.body;

  try {
    const user = await User.findOne({ email });
    if (!user) return res.status(401).json({ message: 'Invalid email or password' });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(401).json({ message: 'Invalid email or password' });

    const token = jwt.sign(
      { id: user._id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: '1d' }
    );

    res.json({
      token,
      user: {
        email: user.email,
        role: user.role,
      },
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
}

export default { loginUser };
