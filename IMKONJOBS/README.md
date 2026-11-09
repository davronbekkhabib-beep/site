# IMKONJOBS — Full-stack starter

Platforma O‘zbekistondagi va xorijdagi ish qidiruvchilar hamda ish beruvchilar uchun.

## Hozirgi tarkib
- Responsive frontend, UZ/RU/EN interfeys tarjimalari.
- Mahalliy/xorijiy vakansiyalarni filtrlash.
- Express API: vakansiyalar, ro‘yxatdan o‘tish/kirish, kompaniya profili, ariza yuborish.
- PostgreSQL schema: users, companies, jobs, applications, resumes.
- JWT token va parollarni bcrypt bilan xeshlash.
- Ish beruvchi vakansiyasi dastlab `pending` holatda yaratiladi; admin tasdig‘idan keyin `published` qilinadi.

## Ishga tushirish
Talablar: Node.js 20+, PostgreSQL 14+.

```bash
npm install
cp .env.example .env
# .env ichida DATABASE_URL va JWT_SECRET ni sozlang
createdb imkonjobs
npm run db:init
npm run dev
```

Brauzer: http://localhost:3000

## Muhim API
- `GET /api/health`
- `GET /api/jobs?q=&market=local|abroad&country=&category=`
- `GET /api/jobs/:id`
- `POST /api/auth/register`
- `POST /api/auth/login`
- `POST /api/employer/company` (Bearer token, employer)
- `POST /api/jobs` (Bearer token, employer)
- `POST /api/applications` (Bearer token, jobseeker)
- `GET /api/applications/mine` (Bearer token, jobseeker)

## Ro‘llar
- `jobseeker` — vakansiyalarni ko‘rish va ariza yuborish.
- `employer` — kompaniya profilini yaratish va vakansiya yuborish.
- `admin` — keyingi bosqichda moderator/admin interfeysi bilan vakansiyalarni tasdiqlash.

## Hali production uchun bajarilishi shart
Bu starter to‘liq ishga tayyor ishlab chiqarish tizimi emas. Deploydan oldin:
1. Admin yaratish va moderation endpoint/UI.
2. Email/SMS OTP yoki tasdiqlash oqimi, parolni tiklash.
3. Rezyume fayllarini xavfsiz object storage'ga yuklash va antivirus tekshiruvi.
4. Admin audit log, kompaniya verifikatsiyasi, spam/fraud moderatsiyasi.
5. Xorijiy ishlar uchun viza, ish ruxsati, ish beruvchi litsenziyasi va shartnoma tekshiruvi maydonlari/ogohlantirishlari.
6. Privacy policy, terms, cookie consent va O‘zbekiston qonunchiligi bo‘yicha yuridik tekshiruv.
7. Testlar, monitoring, backup, rate limits va production secrets.
8. Haqiqiy vakansiyalarni faqat tekshirilgan ish beruvchilardan kiritish. README yoki demo ma’lumotlar haqiqiy taklif hisoblanmaydi.

## Eslatma
Boshlang‘ich frontenddagi namunaviy vakansiyalar faqat demo ma’lumotlar. Haqiqiy ish, maosh, viza yoki turar joy taklifi sifatida ko‘rsatilmasin.


## 2-bosqich qo‘shimchalari: kabinetlar va admin API

Yangi endpointlar:
- `GET /api/profile/me` — joriy foydalanuvchi profili.
- `GET /api/profile/applications` — ish izlovchi arizalari.
- `GET /api/employer/company` — kompaniya profili.
- `GET /api/employer/jobs` — ish beruvchining vakansiyalari.
- `GET /api/employer/applications` — ish beruvchiga kelgan arizalar.
- `PATCH /api/employer/applications/:id` — ariza holatini yangilash.
- `GET /api/admin/overview` — admin statistikasi.
- `GET /api/admin/jobs?status=pending` — moderatsiya navbati.
- `PATCH /api/admin/jobs/:id/moderate` — vakansiyani tasdiqlash/rad etish.
- `GET /api/admin/users` va `GET /api/admin/companies` — ro‘yxatlar.

### Birinchi administratorni tayinlash
1. Saytda admin bo‘ladigan email bilan oddiy akkaunt yarating.
2. `.env` fayliga `ADMIN_EMAIL=admin@example.com` kiriting.
3. `npm run admin:promote` buyrug‘ini bajaring.
4. O‘sha akkauntdan qayta kiring; kabinetda admin panel ko‘rinadi.

Bu promotion skripti mavjud akkauntni admin qiladi; uni ommaviy endpoint sifatida ochmang.

### Cheklovlar va production vazifalari
- Admin API hozir vakansiyani tasdiqlash/rad etish va asosiy ro‘yxat/statistikani beradi. To‘liq audit trail, admin rollarini boshqarish, kompaniya verifikatsiyasi va rad etish sababini saqlash uchun qo‘shimcha jadval va UI kerak.
- Rezyume faylini xavfsiz saqlash hali ulanmagan.
- Ish beruvchi vakansiya yaratish endpointi mavjud; to‘liq vakansiya yaratish formasi va kompaniya kabineti UI keyingi iteratsiyada boyitiladi.
- Production oldidan email/telefon tasdiqlash, CSRF strategiyasi, refresh-token/session boshqaruvi, testlar, audit log, backup va xavfsizlik tekshiruvi shart.

## Vakansiya joylashtirish (Phase 3)

Ish beruvchi kompaniya profilini yaratgach, kabinetdagi **+ Vakansiya qo‘shish** tugmasi orqali e’lon yuborishi mumkin. Forma `/api/jobs` endpointiga yuboriladi; yangi e’lon `pending` holatida saqlanadi va administrator tasdig‘ini kutadi. Tasdiqlangan e’lonlar umumiy qidiruvda ko‘rinadi.

Forma maydonlari: lavozim, bozor (O‘zbekiston/xorij), davlat, shahar, kasb toifasi, ish turi, maosh oralig‘i va valyuta, tavsif, talablar, til talablari hamda viza yordami.


## 4-bosqich: xalqaro valyuta ko‘rsatish
- Vakansiya maoshi asl valyuta kodi bilan saqlanadi; ish beruvchi valyutani tanlashi mumkin.
- Davlat nomi bo‘yicha standart valyuta tavsiya qilinadi (masalan, O‘zbekiston–UZS, Germaniya–EUR, Rossiya–RUB).
- Ish qidiruvchi maoshlarni AUTO, UZS, USD, EUR, RUB va boshqa qo‘llab-quvvatlangan valyutalarda ko‘rishi mumkin.
- `GET /api/currency/rates` kurslarni open.er-api.com manbasidan oladi va serverda 6 soat keshlaydi. Kurslar taxminiy ko‘rsatish uchun; ish haqi to‘lovi yoki bank hisob-kitobi uchun emas.
- Internet bo‘lmasa yoki kurs manbasi ishlamasa, vakansiya asl valyutasida ko‘rsatiladi.

## CV Builder integratsiyasi (qo‘shimcha modul)

1. PostgreSQL'da `db/migration-candidate-cvs.sql` faylini bir marta bajaring.
2. `.env.example` asosida o‘zingizning `.env` faylingizni yarating (avvalgi maxfiy `.env` nusxasini ZIP orqali tarqatmang).
3. `npm install` va `npm run dev` bilan ishga tushiring.
4. Ish izlovchi kabinetida CV Builder bo‘limidan Europass yoki O‘zbekcha ma’lumotnoma yarating.
5. CV ko‘rinishini `Ish beruvchilarga ko‘rsatish` qilib saqlasangiz, faqat o‘sha nomzod ariza yuborgan ish beruvchi CV'ni ko‘ra oladi.
6. Ish beruvchi kabinetidagi ariza kartasida `CV ko‘rish / PDF` tugmasi orqali ochiq CV ko‘riladi va chop etish oynasidan PDF saqlanadi.

CV Builder alohida `candidate_cvs` jadvalidan foydalanadi; mavjud `candidate_profiles` jadvali va anketa ma’lumotlari o‘zgartirilmaydi.
