import { Router } from "express";
import { pool } from "./db.js";
import { requireAuth, requireRole } from "./middleware.js";
const router = Router();
const types = new Set(["uz-latn","uz-cyrl","europass-en"]);
router.get("/",requireAuth,requireRole("jobseeker"),async(req,res)=>{
 try{const r=await pool.query("SELECT id,title,cv_type,language_code,visibility,content,created_at,updated_at FROM candidate_cvs WHERE user_id=$1 ORDER BY updated_at DESC",[req.user.sub]);res.json({cvs:r.rows});}
 catch(e){console.error(e);res.status(500).json({error:"CV_LIST_FAILED"});}
});
router.post("/",requireAuth,requireRole("jobseeker"),async(req,res)=>{
 const {title,cvType,languageCode="uz-latn",content={}}=req.body||{};
 if(!String(title||"").trim()||!types.has(cvType))return res.status(400).json({error:"INVALID_CV_DETAILS"});
 try{const r=await pool.query("INSERT INTO candidate_cvs(user_id,title,cv_type,language_code,content) VALUES($1,$2,$3,$4,$5::jsonb) RETURNING *",[req.user.sub,String(title).trim().slice(0,120),cvType,languageCode,JSON.stringify(content)]);res.status(201).json({cv:r.rows[0]});}
 catch(e){console.error(e);res.status(500).json({error:"CV_CREATE_FAILED"});}
});
router.put("/:id",requireAuth,requireRole("jobseeker"),async(req,res)=>{
 const {title,visibility,content={}}=req.body||{};
 if(!String(title||"").trim()||!["private","employers"].includes(visibility))return res.status(400).json({error:"INVALID_CV_DETAILS"});
 try{const r=await pool.query("UPDATE candidate_cvs SET title=$3,visibility=$4,content=$5::jsonb,updated_at=NOW() WHERE id=$1 AND user_id=$2 RETURNING *",[req.params.id,req.user.sub,String(title).trim().slice(0,120),visibility,JSON.stringify(content)]);if(!r.rowCount)return res.status(404).json({error:"CV_NOT_FOUND"});res.json({cv:r.rows[0]});}
 catch(e){console.error(e);res.status(500).json({error:"CV_UPDATE_FAILED"});}
});
router.delete("/:id",requireAuth,requireRole("jobseeker"),async(req,res)=>{
 try{const r=await pool.query("DELETE FROM candidate_cvs WHERE id=$1 AND user_id=$2 RETURNING id",[req.params.id,req.user.sub]);if(!r.rowCount)return res.status(404).json({error:"CV_NOT_FOUND"});res.json({ok:true});}
 catch(e){console.error(e);res.status(500).json({error:"CV_DELETE_FAILED"});}
});
export default router;
