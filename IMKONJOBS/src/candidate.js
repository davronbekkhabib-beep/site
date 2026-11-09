import { Router } from "express";
import { pool } from "./db.js";
import { requireAuth, requireRole } from "./middleware.js";

const router = Router();
const levels = new Set(["A1", "A2", "B1", "B2", "C1", "C2", ""]) ;
const text = (v, max = 4000) => String(v ?? "").trim().slice(0, max);
const list = (v, max = 30) => Array.isArray(v) ? v.slice(0, max) : [];

router.get("/me", requireAuth, requireRole("jobseeker"), async (req, res) => {
  try {
    const uid = req.user.sub;
    const [p, education, experience, languages, skills] = await Promise.all([
      pool.query("SELECT *, birth_date::text AS birth_date FROM candidate_profiles WHERE user_id=$1", [uid]),
      pool.query("SELECT id,institution,qualification,specialty,country,start_year,end_year,description FROM candidate_education WHERE user_id=$1 ORDER BY start_year DESC NULLS LAST", [uid]),
      pool.query("SELECT id,employer,position,country,city,start_date,end_date,is_current,responsibilities,business_sector FROM candidate_experience WHERE user_id=$1 ORDER BY start_date DESC NULLS LAST", [uid]),
      pool.query("SELECT id,language_name,is_native,listening_level,reading_level,interaction_level,production_level,writing_level,certificate FROM candidate_languages WHERE user_id=$1 ORDER BY is_native DESC,language_name", [uid]),
      pool.query("SELECT id,skill_name,skill_type,proficiency FROM candidate_skills WHERE user_id=$1 ORDER BY skill_type,skill_name", [uid])
    ]);
    const profile = p.rows[0] || {};
const hasPhoto = Boolean(profile.photo_data);
const photoData = profile.photo_data || null;
delete profile.photo_data;

res.json({
  profile,
  education: education.rows,
  experience: experience.rows,
  languages: languages.rows,
  skills: skills.rows,
  hasPhoto,
  photoData
});
  } catch (e) { console.error("candidate profile read:", e); res.status(500).json({ error: "SERVER_ERROR" }); }
});

router.put("/me", requireAuth, requireRole("jobseeker"), async (req, res) => {
  const uid = req.user.sub;
  const b = req.body || {};
  const dbCheck = await pool.query(`
  SELECT
    current_database() AS db_name,
    current_schema() AS schema_name,
    current_schemas(true) AS search_path,
    to_regclass('candidate_profiles') AS resolved_table,
    to_regclass('public.candidate_profiles') AS public_table,
    EXISTS (
      SELECT 1
      FROM information_schema.columns
      WHERE table_schema = 'public'
        AND table_name = 'candidate_profiles'
        AND column_name = 'party_member'
    ) AS has_party_member
`);

console.log("DATABASE CHECK:", dbCheck.rows[0]);
  const photoData = typeof b.photoData === "string" ? b.photoData : null;

  if (photoData) {
   const validPhoto = photoData.startsWith("data:image/jpeg;base64,") ||
                   photoData.startsWith("data:image/png;base64,") ||
                   photoData.startsWith("data:image/webp;base64,");

    if (!validPhoto || photoData.length > 3_000_000) {
      return res.status(400).json({
        error: "PHOTO_INVALID_OR_TOO_LARGE",
        message: "Rasm JPG, PNG yoki WEBP bo‘lishi va 2 MB dan oshmasligi kerak."
      });
    }
  }

  const langs = list(b.languages).filter(x => text(x.languageName, 80));

  for (const l of langs) {
    for (const k of ["listeningLevel", "readingLevel", "interactionLevel", "productionLevel", "writingLevel"]) {
      if (!levels.has(text(l[k], 2).toUpperCase())) {
        return res.status(400).json({ error: "INVALID_LANGUAGE_LEVEL" });
      }
    }
  }
  const client = await pool.connect();
  try {
    await client.query("BEGIN");
    await client.query(`INSERT INTO candidate_profiles
      (user_id,birth_date,birth_place,nationality,citizenship,address,desired_position,desired_country,desired_salary,desired_currency,education_level,specialty,academic_degree,academic_title,awards,elected_memberships,communication_skills,management_skills,professional_skills,computer_skills,other_skills,additional_information,photo_data,photo_mime,cv_language,education_institution,school_years,party_member,party_name,updated_at)
      VALUES ($1,NULLIF($2,'')::date,$3,$4,$5,$6,$7,$8,NULLIF($9,'')::numeric,$10,$11,$12,$13,$14,$15,$16,$17,$18,$19,$20,$21,$22,COALESCE($23,(SELECT photo_data FROM candidate_profiles WHERE user_id=$1)), $24,$25,$26,$27,$28,$29,NOW())
      ON CONFLICT(user_id) DO UPDATE SET birth_date=EXCLUDED.birth_date,birth_place=EXCLUDED.birth_place,nationality=EXCLUDED.nationality,citizenship=EXCLUDED.citizenship,address=EXCLUDED.address,desired_position=EXCLUDED.desired_position,desired_country=EXCLUDED.desired_country,desired_salary=EXCLUDED.desired_salary,desired_currency=EXCLUDED.desired_currency,education_level=EXCLUDED.education_level,specialty=EXCLUDED.specialty,academic_degree=EXCLUDED.academic_degree,academic_title=EXCLUDED.academic_title,awards=EXCLUDED.awards,elected_memberships=EXCLUDED.elected_memberships,communication_skills=EXCLUDED.communication_skills,management_skills=EXCLUDED.management_skills,professional_skills=EXCLUDED.professional_skills,computer_skills=EXCLUDED.computer_skills,other_skills=EXCLUDED.other_skills,additional_information=EXCLUDED.additional_information,photo_data=COALESCE($23,candidate_profiles.photo_data),photo_mime=COALESCE($24,candidate_profiles.photo_mime),cv_language=EXCLUDED.cv_language,education_institution=EXCLUDED.education_institution,school_years=EXCLUDED.school_years,party_member=EXCLUDED.party_member,party_name=EXCLUDED.party_name,updated_at=NOW()`,
      [uid, text(b.birthDate,10),text(b.birthPlace),text(b.nationality,100),text(b.citizenship,100),text(b.address,500),text(b.desiredPosition,180),text(b.desiredCountry,100),b.desiredSalary==null?"":String(b.desiredSalary),text(b.desiredCurrency,3),text(b.educationLevel,100),text(b.specialty,180),text(b.academicDegree,120),text(b.academicTitle,120),text(b.awards),text(b.electedMemberships),text(b.communicationSkills),text(b.managementSkills),text(b.professionalSkills),text(b.computerSkills),text(b.otherSkills),text(b.additionalInformation),photoData,photoData?photoData.slice(5,photoData.indexOf(";")):null,text(b.cvLanguage,20)||"uz-latn",text(b.educationInstitution,250),text(b.schoolYears,20),Boolean(b.partyMember),text(b.partyName,150)]);
    // Ta'lim ma'lumotlari faqat education massivi yuborilganda yangilanadi.
// Frontend education yubormasa, bazadagi eski yozuvlar saqlanadi.
if (Array.isArray(b.education)) {
  await client.query(
    "DELETE FROM candidate_education WHERE user_id=$1",
    [uid]
  );
}

for (const table of ["candidate_experience", "candidate_languages", "candidate_skills"]) {
  await client.query(`DELETE FROM ${table} WHERE user_id=$1`, [uid]);
}
    if (Array.isArray(b.education)) {
  for (const x of list(b.education)) {
    const institution = text(x.institution, 200);
    const qualification = text(x.qualification, 180);
    const specialty = text(x.specialty, 180);
    const startYear = text(x.startYear, 4);
    const endYear = text(x.endYear, 4);

    if (!institution) continue;

    await client.query(
      `INSERT INTO candidate_education
      (user_id, institution, qualification, specialty, country,
       start_year, end_year, description)
      VALUES ($1,$2,$3,$4,$5,NULLIF($6,'')::int,NULLIF($7,'')::int,$8)`,
      [
        uid,
        institution,
        qualification,
        specialty,
        text(x.country, 100),
        startYear,
        endYear,
        text(x.description)
      ]
    );
  }
}
    for (const x of list(b.experience)) if (text(x.employer,200)&&text(x.position,180)) await client.query(`INSERT INTO candidate_experience(user_id,employer,position,country,city,start_date,end_date,is_current,responsibilities,business_sector) VALUES($1,$2,$3,$4,$5,NULLIF($6,'')::date,NULLIF($7,'')::date,$8,$9,$10)`,[uid,text(x.employer,200),text(x.position,180),text(x.country,100),text(x.city,100),text(x.startDate,10),text(x.endDate,10),Boolean(x.isCurrent),text(x.responsibilities),text(x.businessSector,150)]);
    for (const x of langs) await client.query(`INSERT INTO candidate_languages(user_id,language_name,is_native,listening_level,reading_level,interaction_level,production_level,writing_level,certificate) VALUES($1,$2,$3,$4,$5,$6,$7,$8,$9)`,[uid,text(x.languageName,80),Boolean(x.isNative),text(x.listeningLevel,2).toUpperCase()||null,text(x.readingLevel,2).toUpperCase()||null,text(x.interactionLevel,2).toUpperCase()||null,text(x.productionLevel,2).toUpperCase()||null,text(x.writingLevel,2).toUpperCase()||null,text(x.certificate,180)]);
    for (const x of list(b.skills,60)) if (text(x.skillName,120)) await client.query(`INSERT INTO candidate_skills(user_id,skill_name,skill_type,proficiency) VALUES($1,$2,$3,$4)`,[uid,text(x.skillName,120),text(x.skillType,40)||"professional",text(x.proficiency,80)]);
    await client.query("COMMIT"); res.json({ ok: true, message: "Nomzod profili saqlandi." });
} catch (e) {
  await client.query("ROLLBACK");

  console.error("CANDIDATE SAVE ERROR:", e);

  res.status(400).json({
    error: "PROFILE_SAVE_FAILED",
    message: e.message,
    detail: e.detail || "",
    code: e.code || ""
  });
}
  finally { client.release(); }
});

export default router;
