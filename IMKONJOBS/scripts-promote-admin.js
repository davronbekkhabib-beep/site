import "dotenv/config";
import { pool } from "./src/db.js";
const email = process.env.ADMIN_EMAIL;
if (!email) {
  console.error("Set ADMIN_EMAIL to an already-registered account email.");
  process.exitCode = 1;
} else {
  try {
    const r = await pool.query("UPDATE users SET role='admin' WHERE lower(email)=lower($1) RETURNING id,email,role",[email]);
    if (!r.rowCount) {
      console.error("No account found. Register the admin account first, then rerun.");
      process.exitCode = 1;
    } else console.log("Admin role assigned:", r.rows[0]);
  } catch(e) { console.error(e); process.exitCode = 1; }
  finally { await pool.end(); }
}
