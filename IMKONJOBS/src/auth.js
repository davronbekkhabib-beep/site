import { Router } from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { pool } from "./db.js";
const router = Router();

router.post("/register", async (req, res) => {
  const { fullName, email, phone, password, role = "jobseeker", preferredLanguage = "uz" } = req.body ?? {};
  if (!fullName?.trim() || !password || password.length < 8 || (!email && !phone)) {
    return res.status(400).json({ error: "NAME_CONTACT_AND_PASSWORD_REQUIRED", message: "Ism, email yoki telefon va kamida 8 belgili parol kiriting." });
  }
  if (!["jobseeker", "employer"].includes(role)) return res.status(400).json({ error: "INVALID_ROLE" });
  try {
    const hash = await bcrypt.hash(password, 12);
    const result = await pool.query(
      `INSERT INTO users(full_name,email,phone,password_hash,role,preferred_language)
       VALUES($1,$2,$3,$4,$5,$6) RETURNING id,full_name,email,phone,role,preferred_language`,
      [fullName.trim(), email?.toLowerCase() || null, phone || null, hash, role, ["uz","ru","en"].includes(preferredLanguage) ? preferredLanguage : "uz"]
    );
    const user = result.rows[0];
    const token = jwt.sign({ sub: user.id, role: user.role }, process.env.JWT_SECRET, { expiresIn: "7d" });
    res.status(201).json({ user, token });
  } catch (e) {
    if (e.code === "23505") return res.status(409).json({ error: "ACCOUNT_ALREADY_EXISTS" });
    console.error(e); res.status(500).json({ error: "SERVER_ERROR" });
  }
});

router.post("/login", async (req, res) => {
  const { login, password } = req.body ?? {};
  if (!login || !password) return res.status(400).json({ error: "LOGIN_AND_PASSWORD_REQUIRED" });
  try {
    const result = await pool.query(
      "SELECT id,full_name,email,phone,password_hash,role,preferred_language FROM users WHERE lower(email)=lower($1) OR phone=$1 LIMIT 1",
      [login]
    );
    const user = result.rows[0];
    if (!user || !(await bcrypt.compare(password, user.password_hash))) return res.status(401).json({ error: "INVALID_CREDENTIALS" });
    delete user.password_hash;
    const token = jwt.sign({ sub: user.id, role: user.role }, process.env.JWT_SECRET, { expiresIn: "7d" });
    res.json({ user, token });
  } catch (e) { console.error(e); res.status(500).json({ error: "SERVER_ERROR" }); }
});
export default router;
