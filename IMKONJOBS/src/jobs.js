import { Router } from "express";
import { pool } from "./db.js";
import { requireAuth, requireRole } from "./middleware.js";
const router = Router();
const countryCurrency = {"o‘zbekiston":"UZS","uzbekistan":"UZS","rossiya":"RUB","russia":"RUB","germaniya":"EUR","germany":"EUR","fransiya":"EUR","france":"EUR","italiya":"EUR","italy":"EUR","ispaniya":"EUR","spain":"EUR","litva":"EUR","lithuania":"EUR","bolgariya":"EUR","bulgaria":"EUR","polsha":"PLN","poland":"PLN","aqsh":"USD","usa":"USD","united states":"USD","kanada":"CAD","canada":"CAD","buyuk britaniya":"GBP","united kingdom":"GBP","angliya":"GBP","qozog‘iston":"KZT","kazakhstan":"KZT","turkiya":"TRY","turkey":"TRY","baa":"AED","uae":"AED","janubiy koreya":"KRW","south korea":"KRW","yaponiya":"JPY","japan":"JPY","shveytsariya":"CHF","switzerland":"CHF"};
function defaultCurrency(country){return countryCurrency[String(country||"").trim().toLowerCase()] || "USD";}

router.get("/", async (req, res) => {
  const { q, market, country, category, employmentType, page = "1", limit = "20" } = req.query;
  const values = [];
  const where = ["j.status = 'published'"];
  const add = (sql, value) => { values.push(value); where.push(sql.replace("?", `$${values.length}`)); };
  if (market && ["local","abroad"].includes(market)) add("j.market = ?", market);
  if (country) add("j.country = ?", country);
  if (category) add("j.category = ?", category);
  if (employmentType) add("j.employment_type = ?", employmentType);
  if (q) { values.push(`%${q}%`); where.push(`(j.title ILIKE $${values.length} OR j.description ILIKE $${values.length} OR c.name ILIKE $${values.length})`); }
  const p = Math.max(1, Number(page) || 1), l = Math.min(50, Math.max(1, Number(limit) || 20));
  try {
    const result = await pool.query(
      `SELECT j.id,j.title,j.description,j.market,j.country,j.city,j.category,j.employment_type,
       j.salary_min,j.salary_max,j.salary_currency,j.salary_period,j.created_at,
       c.name AS company_name,c.logo_url AS company_logo
       FROM jobs j JOIN companies c ON c.id=j.company_id
       WHERE ${where.join(" AND ")}
       ORDER BY j.created_at DESC LIMIT ${l} OFFSET ${(p-1)*l}`, values
    );
    res.json({ data: result.rows, page: p, limit: l });
  } catch (e) { console.error(e); res.status(500).json({ error: "SERVER_ERROR" }); }
});

router.get("/:id", async (req, res) => {
  try {
    const r = await pool.query(
      `SELECT j.*, c.name AS company_name,c.website AS company_website
       FROM jobs j JOIN companies c ON c.id=j.company_id
       WHERE j.id=$1 AND j.status='published'`, [req.params.id]
    );
    if (!r.rowCount) return res.status(404).json({ error: "JOB_NOT_FOUND" });
    res.json(r.rows[0]);
  } catch (e) { console.error(e); res.status(500).json({ error: "SERVER_ERROR" }); }
});


router.post("/", requireAuth, requireRole("employer","admin"), async (req, res) => {
  const {
    title, description, market, country, city, category,
    employmentType, salaryMin, salaryMax, salaryCurrency,
    salaryPeriod, visaSupport, languageRequirements, requirements
  } = req.body ?? {};

  if (!title?.trim() || !description?.trim() ||
      !["local","abroad"].includes(market) || !country || !category) {
    return res.status(400).json({ error: "REQUIRED_FIELDS_MISSING" });
  }

  try {
    const isAdmin = req.user.role === "admin";
    let companyId = null;

    if (!isAdmin) {
      const company = await pool.query(
        "SELECT id FROM companies WHERE owner_user_id=$1 LIMIT 1",
        [req.user.sub]
      );

      if (!company.rowCount) {
        return res.status(400).json({ error: "COMPANY_PROFILE_REQUIRED" });
      }

      companyId = company.rows[0].id;
    }

    const r = await pool.query(
      `INSERT INTO jobs(
        company_id,title,description,market,country,city,category,
        employment_type,salary_min,salary_max,salary_currency,salary_period,
        visa_support,language_requirements,requirements,status,created_by_admin
      )
      VALUES($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15,$16,$17)
      RETURNING id,title,status,created_at`,
      [
        companyId, title, description, market, country, city || null,
        category, employmentType || "full_time", salaryMin || null,
        salaryMax || null, salaryCurrency || defaultCurrency(country),
        salaryPeriod || "month", !!visaSupport,
        languageRequirements || null, requirements || null,
        isAdmin ? "published" : "pending", isAdmin
      ]
    );

    res.status(201).json(r.rows[0]);
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: "SERVER_ERROR" });
  }
});

export default router;
