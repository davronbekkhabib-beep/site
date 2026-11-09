import { Router } from "express";
import { pool } from "./db.js";
import { requireAuth, requireRole } from "./middleware.js";
const router = Router();

router.post("/company", requireAuth, requireRole("employer"), async (req, res) => {
  const { name, website, description, country, city, contactEmail, contactPhone } = req.body ?? {};
  if (!name?.trim()) return res.status(400).json({ error: "COMPANY_NAME_REQUIRED" });
  try {
    const r = await pool.query(
      `INSERT INTO companies(owner_user_id,name,website,description,country,city,contact_email,contact_phone)
       VALUES($1,$2,$3,$4,$5,$6,$7,$8)
       RETURNING id,name,website,description,country,city`,
      [req.user.sub,name.trim(),website||null,description||null,country||"Uzbekistan",city||null,contactEmail||null,contactPhone||null]
    );
    res.status(201).json(r.rows[0]);
  } catch (e) {
    if (e.code === "23505") return res.status(409).json({ error: "COMPANY_PROFILE_EXISTS" });
    console.error(e); res.status(500).json({ error: "SERVER_ERROR" });
  }
});

router.get("/company", requireAuth, requireRole("employer"), async (req,res) => {
  try {
    const r = await pool.query("SELECT id,name,website,description,country,city,contact_email,contact_phone,verified_at FROM companies WHERE owner_user_id=$1",[req.user.sub]);
    res.json(r.rows[0] || null);
  } catch(e) { console.error(e); res.status(500).json({error:"SERVER_ERROR"}); }
});
router.get("/jobs", requireAuth, requireRole("employer"), async (req,res) => {
  try {
    const r = await pool.query(
      `SELECT j.id,j.title,j.country,j.market,j.status,j.created_at,COUNT(a.id)::int AS applications_count
       FROM jobs j JOIN companies c ON c.id=j.company_id LEFT JOIN applications a ON a.job_id=j.id
       WHERE c.owner_user_id=$1 GROUP BY j.id ORDER BY j.created_at DESC`,[req.user.sub]);
    res.json({data:r.rows});
  } catch(e) { console.error(e); res.status(500).json({error:"SERVER_ERROR"}); }
});
router.get("/applications", requireAuth, requireRole("employer"), async (req,res) => {
  try {
    const r = await pool.query(
      `SELECT a.id,a.status,a.created_at,a.cover_letter,u.full_name,u.email,u.phone,j.title AS job_title,
       (CASE WHEN a.cv_id IS NOT NULL THEN 1 ELSE 0 END)::int AS cv_count
       FROM applications a JOIN jobs j ON j.id=a.job_id JOIN companies c ON c.id=j.company_id
       JOIN users u ON u.id=a.applicant_user_id WHERE c.owner_user_id=$1 ORDER BY a.created_at DESC`,[req.user.sub]);
    res.json({data:r.rows});
  } catch(e) { console.error(e); res.status(500).json({error:"SERVER_ERROR"}); }
});
router.get("/applications/:id/cvs", requireAuth, requireRole("employer"), async (req,res) => {
 try {
  const r=await pool.query(`SELECT cv.id,cv.title,cv.cv_type,cv.language_code,(cv.content || jsonb_build_object('photoData',COALESCE(cv.content->>'photoData',cp.photo_data))) AS content,cv.updated_at
   FROM applications a JOIN jobs j ON j.id=a.job_id JOIN companies c ON c.id=j.company_id
   JOIN candidate_cvs cv ON cv.id=a.cv_id
   LEFT JOIN candidate_profiles cp ON cp.user_id=a.applicant_user_id
   WHERE a.id=$1 AND c.owner_user_id=$2 AND cv.visibility='employers'`,[req.params.id,req.user.sub]);
  res.json({data:r.rows});
 } catch(e){console.error(e);res.status(500).json({error:"APPLICATION_CVS_FAILED"});}
});
router.patch("/applications/:id", requireAuth, requireRole("employer"), async (req,res) => {
  const {status} = req.body ?? {};
  if (!["viewed","shortlisted","rejected","accepted"].includes(status)) return res.status(400).json({error:"INVALID_STATUS"});
  try {
    const r = await pool.query(
      `UPDATE applications a SET status=$1 FROM jobs j,companies c
       WHERE a.id=$2 AND a.job_id=j.id AND j.company_id=c.id AND c.owner_user_id=$3
       RETURNING a.id,a.status`,[status,req.params.id,req.user.sub]);
    if (!r.rowCount) return res.status(404).json({error:"APPLICATION_NOT_FOUND"});
    res.json(r.rows[0]);
  } catch(e) { console.error(e); res.status(500).json({error:"SERVER_ERROR"}); }
});
export default router;
