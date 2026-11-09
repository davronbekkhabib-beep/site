import { Router } from "express";
import { pool } from "./db.js";
import { requireAuth, requireRole } from "./middleware.js";
const router = Router();
router.get("/me", requireAuth, async (req,res) => {
  try {
    const r = await pool.query("SELECT id,full_name,email,phone,role,preferred_language,created_at FROM users WHERE id=$1",[req.user.sub]);
    if (!r.rowCount) return res.status(404).json({error:"USER_NOT_FOUND"});
    res.json(r.rows[0]);
  } catch(e) { console.error(e); res.status(500).json({error:"SERVER_ERROR"}); }
});
router.get("/applications", requireAuth, requireRole("jobseeker"), async (req,res) => {
  try {
    const r = await pool.query(
      `SELECT a.id,a.status,a.created_at,j.title,j.country,c.name AS company_name
       FROM applications a JOIN jobs j ON j.id=a.job_id LEFT JOIN companies c ON c.id=j.company_id
       WHERE a.applicant_user_id=$1 ORDER BY a.created_at DESC`,[req.user.sub]);
    res.json({data:r.rows});
  } catch(e) { console.error(e); res.status(500).json({error:"SERVER_ERROR"}); }
});
export default router;
