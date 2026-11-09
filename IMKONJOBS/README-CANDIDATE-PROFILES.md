# IMKONJOBS — 1-bosqich: nomzod anketasi

Ushbu versiyada nomzod profili uchun qo‘shimcha API va PostgreSQL jadvallari qo‘shilgan. Eski jadvallar o‘chirilmaydi.

## Muhim xavfsizlik
- `.env` faylini ZIPga qo‘shmang.
- `node_modules` ZIPga qo‘shilmaydi; kerak bo‘lsa `npm.cmd install` ishlating.
- Mavjud PostgreSQL bazasini qayta yaratmang va `npm run db:init` ishlatmang.

## Birinchi marta yangilash
1. Ishlayotgan serverni to‘xtating (`Ctrl+C`).
2. Loyihaning eski papkasidan alohida zaxira nusxa oling.
3. Ushbu ZIPni yangi papkaga oching.
4. Eski loyihangizdagi `.env` faylini yangi loyiha papkasiga o‘zingiz ko‘chiring. Uni hech kimga yubormang.
5. PostgreSQL’da aynan hozir ishlatayotgan IMKONJOBS bazasini tanlang va `db/migration-candidate-profiles.sql` faylini bir marta ishga tushiring. pgAdmin’da Query Tool orqali SQL faylni ochib Execute bosing. Bu migratsiya faqat yangi jadvallar yaratadi.
6. Terminalda loyiha papkasiga kirib `npm.cmd install`, so‘ng `npm.cmd run dev` bajaring.
7. Ish izlovchi akkaunt bilan kiring va Kabinet → Nomzod anketasi bo‘limini to‘ldiring.

## Yangi API
- `GET /api/candidate/me` — joriy nomzod profilini olish.
- `PUT /api/candidate/me` — profil, ta’lim, tajriba, tillar, ko‘nikmalar va rasmni saqlash.

API faqat `jobseeker` roli uchun ochiq. Rasm JPG/PNG/WEBP, maksimal 2 MB. Rasm shaxsiy profil ma’lumoti sifatida saqlanadi; ommaviy URL sifatida chiqarilmaydi.

## Hozirgi bosqich chegarasi
Bu birinchi iteratsiya: anketa va ma’lumotlar bazasi. CV PDF/DOCX import, OCR/AI parsing, AI tahriri va ikki CV shablonini keyingi iteratsiyalarda qo‘shamiz. Hozircha CVni yuklab olish tugmasi yoki to‘lov mavjud deb hisoblamang.
