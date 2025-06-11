// =====FILE COMMENT BEGINS=====
//  1. Developer Name: Kashyap Kotak
//  2. Developer Email ID: kashyap@quixilinx.com
//  3. File Description: React component handling user login. It collects user credentials, sends them to backend API, handles response, and manages auth state.
//  4. Components List:
//     1. LoginPage - Displays login form, handles input, submission, and error display.
//  5. Date Created: 04-06-2025
//  6. Date Modified: 04-06-2025
//  7. Version number: 1.0
//  8. Current version Developer Name: Kashyap Kotak
//  9. Current version Developer Email ID: kashyap@quixilinx.com
// 10. Current version description: Created login form, integrated API call, added error handling and localStorage for token.
// =====FILE COMMENT ENDS======

import React, { useEffect } from 'react';
import { supabase } from '../supabaseClient';

function LoginPage() {
  useEffect(() => {
    async function testSupabaseAuth() {
      console.log("⏳ Checking Supabase session...");

      const { data, error } = await supabase.auth.getSession();

      console.log("🔑 Session Data:", data);
      console.log("❗ Session Error:", error);

      if (error) {
        console.error("❌ Supabase Auth Error:", error.message);
      } else {
        console.log("✅ Supabase is reachable. Session info:", data.session);
      }
    }

    testSupabaseAuth();
  }, []);

  return <div>Testing Supabase Connection… Check Console</div>;
}

export default LoginPage;
