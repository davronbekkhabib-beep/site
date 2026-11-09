import { Router } from "express";
import { pool } from "./db.js";
import { requireAuth, requireRole } from "./middleware.js";
const router = Router();
router.use(requireAuth, requireRole("admin"));

router.get("/overview", async (_req,res) => {
  try {
    const [users,jobs,pending,companies,applications] = await Promise.all([
      pool.query("SELECT COUNT(*)::int AS count FROM users"),
      pool.query("SELECT COUNT(*)::int AS count FROM jobs"),
      pool.query("SELECT COUNT(*)::int AS count FROM jobs WHERE status='pending'"),
      pool.query("SELECT COUNT(*)::int AS count FROM companies"),
      pool.query("SELECT COUNT(*)::int AS count FROM applications")
    ]);
    res.json({users:users.rows[0].count,jobs:jobs.rows[0].count,pendingJobs:pending.rows[0].count,companies:companies.rows[0].count,applications:applications.rows[0].count});
  } catch(e) { console.error(e); res.status(500).json({error:"SERVER_ERROR"}); }
});

router.get("/jobs", async (req, res) => {
  const status = ["pending", "published", "rejected", "closed"].includes(req.query.status)
    ? req.query.status
    : "all";

  try {
    const values = [];
    const condition = status === "all" ? "" : "WHERE j.status=$1";

    if (status !== "all") values.push(status);

    const r = await pool.query(
  `SELECT
     j.id,
     j.title,
     j.description,
     j.country,
     j.city,
     j.market,
     j.category,
     j.employment_type,
     j.salary_min,
     j.salary_max,
     j.salary_currency,
     j.salary_period,
     j.visa_support,
     j.language_requirements,
     j.requirements,
     j.status,
     j.created_at,
     CASE
       WHEN j.created_by_admin IS NOT NULL THEN 'IMKONJOBS'
       ELSE COALESCE(c.name, 'IMKONJOBS')
     END AS company_name,
     c.verified_at
   FROM jobs j
   LEFT JOIN companies c ON c.id = j.company_id
   ${condition}
   ORDER BY j.created_at DESC
   LIMIT 200`,
  values
);
console.log("ADMIN DB JOBS:", r.rows.length, r.rows.map(x => x.title));
    res.json({ data: r.rows });
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: "SERVER_ERROR" });
  }
});
router.patch("/jobs/:id/moderate", async (req,res) => {
  const {status,reason=""} = req.body ?? {};
  if (!["published","rejected"].includes(status)) return res.status(400).json({error:"INVALID_STATUS"});
  try {
    const r = await pool.query("UPDATE jobs SET status=$1 WHERE id=$2 AND status='pending' RETURNING id,title,status",[status,req.params.id]);
    if (!r.rowCount) return res.status(404).json({error:"PENDING_JOB_NOT_FOUND"});
    // The reason is returned for the admin UI; production should persist it in an audit/moderation table.
    res.json({...r.rows[0],moderationNote:String(reason).slice(0,1000)});
  } catch(e) { console.error(e); res.status(500).json({error:"SERVER_ERROR"}); }
});

router.patch("/jobs/:id", async (req, res) => {
  const {
    title, description, market, country, city, category,
    employmentType, salaryMin, salaryMax, salaryCurrency,
    salaryPeriod, visaSupport, languageRequirements, requirements
  } = req.body ?? {};

  if (!title?.trim() || !description?.trim() ||
      !["local", "abroad"].includes(market) || !country || !category) {
    return res.status(400).json({ error: "REQUIRED_FIELDS_MISSING" });
  }

  try {
    const r = await pool.query(
      `UPDATE jobs SET
        title=$1, description=$2, market=$3, country=$4, city=$5,
        category=$6, employment_type=$7, salary_min=$8, salary_max=$9,
        salary_currency=$10, salary_period=$11, visa_support=$12,
        language_requirements=$13, requirements=$14
       WHERE id=$15
       RETURNING id,title,status`,
      [
        title, description, market, country, city || null, category,
        employmentType || "full_time",
salaryMin ?? null,
salaryMax ?? null,
salaryCurrency || null,
salaryPeriod || "month",
!!visaSupport,
languageRequirements || null,
requirements || null,
req.params.id
      ]
    );

    if (!r.rowCount) return res.status(404).json({ error: "JOB_NOT_FOUND" });
    res.json(r.rows[0]);
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: "SERVER_ERROR" });
  }
});

router.delete("/jobs/:id", async (req, res) => {
  try {
    const r = await pool.query(
      "DELETE FROM jobs WHERE id=$1 RETURNING id",
      [req.params.id]
    );

    if (!r.rowCount) return res.status(404).json({ error: "JOB_NOT_FOUND" });
    res.json({ success: true, id: r.rows[0].id });
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: "SERVER_ERROR" });
  }
});

router.get("/users", async (_req,res) => {
  try {
    const r = await pool.query("SELECT id,full_name,email,phone,role,created_at FROM users ORDER BY created_at DESC LIMIT 200");
    res.json({data:r.rows});
  } catch(e) { console.error(e); res.status(500).json({error:"SERVER_ERROR"}); }
});
router.get("/companies", async (_req,res) => {
  try {
    const r = await pool.query("SELECT id,name,country,city,verified_at,created_at FROM companies ORDER BY created_at DESC LIMIT 200");
    res.json({data:r.rows});
  } catch(e) { console.error(e); res.status(500).json({error:"SERVER_ERROR"}); }
});
export default router;
