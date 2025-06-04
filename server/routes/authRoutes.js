// =====FILE COMMENT BEGINS=====
//  1. Developer Name: Kashyap Kotak
//  2. Developer Email ID: kashyap@quixilinx.com
//  3. File Description: Express routes for authentication including login API. Validates user credentials, returns JWT on success.
//  4. Routes:
//     1. POST /login - Accepts email and password, validates, returns token and user info.
//  5. Date Created: 04-06-2025
//  6. Date Modified: 04-06-2025
//  7. Version number: 1.0
//  8. Current version Developer Name: Kashyap Kotak
//  9. Current version Developer Email ID: kashyap@quixilinx.com
// 10. Current version description: Implemented login logic with bcrypt password check and JWT generation.
// =====FILE COMMENT ENDS======

import router from 'express';
import loginController from '../controllers/Authentication/loginController';

router.post('/login', loginController.loginUser);

export default router;
