import { Router } from "express";
import { pool } from "./db.js";
import { requireAuth, requireRole } from "./middleware.js";
const router = Router();

router.post("/", requireAuth, requireRole("jobseeker"), async (req, res) => {
  const { jobId, cvId, coverLetter = "" } = req.body ?? {};
  if (!jobId || !cvId) return res.status(400).json({ error: "JOB_AND_CV_REQUIRED", message: "Vakansiya va CV tanlanishi kerak." });
  const client = await pool.connect();
  try {
    await client.query("BEGIN");
    const job = await client.query("SELECT id,market FROM jobs WHERE id=$1 AND status='published' FOR SHARE", [jobId]);
    if (!job.rowCount) { await client.query("ROLLBACK"); return res.status(404).json({ error: "JOB_NOT_FOUND" }); }
    const requiredType = job.rows[0].market === "abroad" ? "europass-en" : "uz-latn";
    const cv = await client.query("SELECT id,cv_type,visibility FROM candidate_cvs WHERE id=$1 AND user_id=$2", [cvId, req.user.sub]);
    if (!cv.rowCount) { await client.query("ROLLBACK"); return res.status(404).json({ error: "CV_NOT_FOUND", message: "Tanlangan CV topilmadi." }); }
    if (cv.rows[0].cv_type !== requiredType) { await client.query("ROLLBACK"); return res.status(400).json({ error: "CV_TEMPLATE_MISMATCH", requiredType, message: requiredType === "europass-en" ? "Xorijiy ish uchun Europass CV tanlang." : "O‘zbekistondagi ish uchun o‘zbekcha ma’lumotnoma tanlang." }); }
    if (cv.rows[0].visibility !== "employers") {
      await client.query("UPDATE candidate_cvs SET visibility='employers',updated_at=NOW() WHERE id=$1", [cvId]);
    }
    const r = await client.query(
      "INSERT INTO applications(job_id,applicant_user_id,cover_letter,cv_id) VALUES($1,$2,$3,$4) RETURNING id,status,created_at,cv_id",
      [jobId, req.user.sub, String(coverLetter).slice(0,10000), cvId]
    );
    await client.query("COMMIT");
    res.status(201).json(r.rows[0]);
  } catch (e) {
    await client.query("ROLLBACK");
    if (e.code === "23505") return res.status(409).json({ error: "ALREADY_APPLIED", message: "Bu vakansiyaga avval ariza yuborgansiz." });
    console.error(e); res.status(500).json({ error: "SERVER_ERROR" });
  } finally { client.release(); }
});

router.get("/mine", requireAuth, requireRole("jobseeker"), async (req, res) => {
  try {
    const r = await pool.query(
      `SELECT a.id,a.status,a.created_at,a.cv_id,j.title,j.country,j.market,c.name AS company_name
       FROM applications a
JOIN jobs j ON j.id=a.job_id
LEFT JOIN companies c ON c.id=j.company_id
       WHERE a.applicant_user_id=$1 ORDER BY a.created_at DESC`, [req.user.sub]
    );
    res.json({ data: r.rows });
  } catch (e) { console.error(e); res.status(500).json({ error: "SERVER_ERROR" }); }
});
export default router;
