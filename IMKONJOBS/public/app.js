const translations = {
 uz:{tagline:"XUSUSIY BANDLIK AGENTLIGI",contactTitle:"Biz bilan bog‘laning",phoneLabel:"Telefon",emailLabel:"Elektron pochta",vacancies:"Vakansiyalar",countries:"Davlatlar",employers:"Iş beruvçilar",login:"Kiriş",register:"Röyxatdan ötiş",hero:"Öz işingizni toping. Kelajagingizni yarating.",subtitle:"Özbekistonda va dunyoning turli mamlakatlarida yangi imkoniyatlar sari.",allJobs:"Barça işlar",localJobs:"🇺🇿 Özbekistonda",abroadJobs:"🌍 Xorijda",searchPlaceholder:"Kasb, lavozim yoki kompaniya",allCountries:"Barça davlatlar",allCategories:"Barça kasblar",search:"Iş qidiriş",note:"Iş qidiriş bepul · Mahalliy va xalqaro vakansiyalar",popular:"Ommabop kasblar",choose:"Özingizga mos yönalişni tanlang",latest:"Yangi vakansiyalar",selected:"Siz uçun tanlangan iş imkoniyatlari",employerTitle:"Iş beruvçimisiz?",employerText:"Vakansiyangizni joylaştiring va kerakli mutaxassislarni toping.",post:"Vakansiya joylaştiriş",abroadTitle:"Xorijda işlaş",abroadText:"Davlatlar, iş şartlari va talablar bilan tanişing.",viewAbroad:"Xorijiy işlarni köriş",aboutText:"Mahalliy va xalqaro mehnat bozoridagi imkoniyatlarni bir platformada jamlaymiz.",trust1:"Bir platforma",trust1d:"Özbekiston va xorijiy mehnat bozori",trust2:"Qulay qidiruv",trust2d:"Kasb, davlat va iş şartlari böyiça",trust3:"Şaffof ma’lumot",trust3d:"Iş şartlarini oldindan köriş",apply:"Ariza yuboriş",local:"Mahalliy iş",abroad:"Xorijiy iş",conditions:"Şartlar",noJobs:"Mos vakansiya topilmadi.",salary:"Maoş",
cvAdditional:"Qöşimcha ma’lumot",
cvAdditionalPlaceholder:"Qöshimcha könikmalar, yutuqlar va boşqa muhim ma’lumotlar",driver:"Haydovchi",builder:"Quruvchi",cook:"Oshpaz",electrician:"Elektrik",hotel:"Mehmonxona",warehouse:"Omborchi"},
 ru:{tagline:"ЧАСТНОЕ АГЕНТСТВО ЗАНЯТОСТИ",contactTitle:"Свяжитесь с нами",phoneLabel:"Телефон",emailLabel:"Электронная почта",vacancies:"Вакансии",countries:"Страны",employers:"Работодателям",login:"Войти",register:"Регистрация",hero:"Найдите работу. Создайте своё будущее.",subtitle:"Новые возможности в Узбекистане и по всему миру.",allJobs:"Все вакансии",localJobs:"🇺🇿 В Узбекистане",abroadJobs:"🌍 За рубежом",searchPlaceholder:"Профессия, должность или компания",allCountries:"Все страны",allCategories:"Все профессии",search:"Найти работу",note:"Поиск работы бесплатно · Местные и международные вакансии",popular:"Популярные профессии",choose:"Выберите подходящее направление",latest:"Новые вакансии",selected:"Подходящие возможности для вас",employerTitle:"Вы работодатель?",employerText:"Разместите вакансию и найдите нужных специалистов.",post:"Разместить вакансию",abroadTitle:"Работа за рубежом",abroadText:"Изучите страны, условия и требования.",viewAbroad:"Смотреть вакансии за рубежом",aboutText:"Объединяем возможности местного и международного рынка труда.",trust1:"Одна платформа",trust1d:"Рынок труда Узбекистана и других стран",trust2:"Удобный поиск",trust2d:"По профессии, стране и условиям",trust3:"Прозрачность",trust3d:"Условия работы заранее",apply:"Откликнуться",local:"Местная работа",abroad:"Работа за рубежом",conditions:"Условия",noJobs:"Вакансии не найдены.",salary:"Зарплата",
cvAdditional:"Дополнительная информация",
cvAdditionalPlaceholder:"Дополнительные навыки, достижения и другая важная информация",driver:"Водитель",builder:"Строитель",cook:"Повар",electrician:"Электрик",hotel:"Гостиничный персонал",warehouse:"Работник склада"},
 en:{tagline:"PRIVATE EMPLOYMENT AGENCY",contactTitle:"Contact us",phoneLabel:"Phone",emailLabel:"Email",vacancies:"Jobs",countries:"Countries",employers:"Employers",login:"Log in",register:"Sign up",hero:"Find your job. Build your future.",subtitle:"New opportunities in Uzbekistan and around the world.",allJobs:"All jobs",localJobs:"🇺🇿 In Uzbekistan",abroadJobs:"🌍 Abroad",searchPlaceholder:"Profession, title or company",allCountries:"All countries",allCategories:"All professions",search:"Search jobs",note:"Free job search · Local and international vacancies",popular:"Popular professions",choose:"Choose the field that suits you",latest:"Latest vacancies",selected:"Selected opportunities for you",employerTitle:"Are you an employer?",employerText:"Post a vacancy and find the right professionals.",post:"Post a vacancy",abroadTitle:"Work abroad",abroadText:"Explore countries, conditions and requirements.",viewAbroad:"Browse international jobs",aboutText:"Bringing local and international job opportunities together.",trust1:"One platform",trust1d:"Uzbekistan and international job markets",trust2:"Easy search",trust2d:"By profession, country and conditions",trust3:"Transparency",trust3d:"Know the work conditions in advance",apply:"Apply",local:"Local job",abroad:"International job",conditions:"Conditions",noJobs:"No matching vacancies found.",salary:"Salary",
cvAdditional:"Additional information",
cvAdditionalPlaceholder:"Additional skills, achievements and other important information",driver:"Driver",builder:"Construction worker",cook:"Cook",electrician:"Electrician",hotel:"Hotel staff",warehouse:"Warehouse worker"}
};
const sampleJobs = [
 {title:"Beton aralaştirgich haydovchisi",company:"Titan Cement",country:"Bolgariya",market:"abroad",salary:"€1 800 – 2 300",emoji:"🚛",cat:"Haydovchi",conditions:"Turar joy va iş şartlari iş beruvçi bilan aniqlaştiriladi"},
 {title:"Avtobus haydovçisi",company:"Transport kompaniyasi",country:"Litva",market:"abroad",salary:"€1 600 – 2 200",emoji:"🚌",cat:"Haydovchi",conditions:"D toifali haydovçilik guvohnomasi talab qilinadi"},
 {title:"Ombor operatori",company:"Mahalliy logistika kompaniyasi",country:"Özbekiston",market:"local",salary:"6 – 9 mln söm",emoji:"📦",cat:"Omborçi",conditions:"Tajriba afzallik beradi"},
 {title:"Quriliş ustasi",company:"Quriliş kompaniyasi",country:"Germaniya",market:"abroad",salary:"€2 000 – 2 800",emoji:"🏗️",cat:"Quruvçi",conditions:"Malaka va tajriba talab etiladi"},
 {title:"Savdo menejeri",company:"Toşkent kompaniyasi",country:"Özbekiston",market:"local",salary:"8 – 15 mln söm",emoji:"💼",cat:"Savdo",conditions:"Muloqot könikmalari talab qilinadi"},
 {title:"Mehmonxona xodimi",company:"Hotel Group",country:"Turkiya",market:"abroad",salary:"$900 – 1 400",emoji:"🏨",cat:"Mehmonxona",conditions:"Turk yoki ingliz tili afzallik beradi"},
 {title:"Elektrik",company:"Texnik xizmat körsatiş",country:"Özbekiston",market:"local",salary:"7 – 12 mln söm",emoji:"⚡",cat:"Elektrik",conditions:"Kasbiy tajriba talab etiladi"}
];
let market="all", lang=( ["uz","ru","en"].includes(localStorage.getItem("imkonjobs_lang")) ? localStorage.getItem("imkonjobs_lang") : "uz" ), jobs=sampleJobs;
let fxRates=null;
const countryCurrency={"Özbekiston":"UZS","uzbekistan":"UZS","rossiya":"RUB","russia":"RUB","germaniya":"EUR","germany":"EUR","fransiya":"EUR","france":"EUR","italiya":"EUR","italy":"EUR","ispaniya":"EUR","spain":"EUR","litva":"EUR","lithuania":"EUR","bolgariya":"EUR","bulgaria":"EUR","polşa":"PLN","poland":"PLN","aqş":"USD","usa":"USD","united states":"USD","kanada":"CAD","canada":"CAD","buyuk britaniya":"GBP","united kingdom":"GBP","angliya":"GBP","qozoğiston":"KZT","kazakhstan":"KZT","turkiya":"TRY","turkey":"TRY","baa":"AED","uae":"AED","janubiy koreya":"KRW","south korea":"KRW","yaponiya":"JPY","japan":"JPY","şveytsariya":"CHF","switzerland":"CHF"};
function currencyForCountry(country){return countryCurrency[String(country||"").trim().toLowerCase()]||"USD"}
function money(value, code) {
  const number = Number(value);

  if (!Number.isFinite(number)) return "Kelişiladi";

  const formatted = new Intl.NumberFormat("uz-UZ", {
    maximumFractionDigits: 0,
    minimumFractionDigits: 0,
    useGrouping: true
  }).format(number);

  const currencyNames = {
    UZS: "söm",
    USD: "USD",
    EUR: "EUR",
    RUB: "RUB",
    GBP: "GBP",
    TRY: "TRY",
    KZT: "KZT",
    AED: "AED",
    SAR: "SAR"
  };

  return `${formatted} ${currencyNames[code] || code}`;
}
function salaryForJob(j) {
  let min = Number(j.salary_min);
  let max = Number(j.salary_max);

  let source = j.salary_currency;

  // Agar alohida maoş maydonlari bölmasa,
  // salary matnidan qiymatlarni ajratib olamiz.
  if (
    (j.salary_min == null || j.salary_max == null) &&
    j.salary
  ) {
    const values = String(j.salary).match(/\d+(?:[.,]\d+)?/g);

    if (!values || !values.length) {
      return j.salary || "Kelişiladi";
    }

    min = Number(values[0].replace(",", "."));
    max = values.length > 1
      ? Number(values[1].replace(",", "."))
      : min;

    const currencyMatch = String(j.salary).match(
      /\b(UZS|USD|EUR|RUB|GBP|TRY|KZT|AED|PLN|CAD|CHF|JPY|KRW)\b/i
    );

    source = currencyMatch
      ? currencyMatch[1].toUpperCase()
      : currencyForCountry(j.country);
  }

  source = source || currencyForCountry(j.country);

  const pref = $("displayCurrency")?.value || "AUTO";
  const target = pref === "AUTO" ? source : pref;

  if (target !== source) {
    const rates = fxRates?.rates;

    if (!rates?.[source] || !rates?.[target]) {
      return `${money(min, source)} – ${money(max, source)}`;
    }

    min = min / rates[source] * rates[target];
    max = max / rates[source] * rates[target];
  }

  return `${money(min, target)} – ${money(max, target)}${
    target !== source
      ? ` <small>(asl ${source})</small>`
      : ""
  }`;
}
async function loadFxRates(){try{const response=await fetch("/api/currency/rates");if(response.ok){fxRates=await response.json();render()}}catch(e){console.warn("FX kurslari yuklanmadi",e)}}

const $=id=>document.getElementById(id);
function t(key){return translations[lang][key]||translations.uz[key]||key}
function applyLanguage(){
 document.documentElement.lang=lang;
 if($("lang")) $("lang").value=lang;
 document.querySelectorAll("[data-i18n]").forEach(el=>el.textContent=t(el.dataset.i18n));
 document.querySelectorAll("[data-placeholder]").forEach(el=>el.placeholder=t(el.dataset.placeholder));
 render();
}
function escapeHtml(v){return String(v??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
function render(){
 const q=$("q").value.toLowerCase(),country=$("country").value,cat=$("category").value;
 const filtered=jobs.filter(j=>(market==="all"||j.market===market)&&(!country||j.country===country)&&(!cat||j.cat===cat)&&(!q||(j.title+" "+j.company+" "+j.country).toLowerCase().includes(q)));
 $("count").textContent=filtered.length+"";
 $("joblist").innerHTML=filtered.length?filtered.map(j=>`<article class="job"><div class="jobtop"><div><h3>${j.emoji} ${escapeHtml(j.title)}</h3><div class="company">${escapeHtml(j.company)}</div></div><span class="tag">${j.market==="abroad"?t("abroad"):t("local")}</span></div><div class="meta"><span>📍 ${escapeHtml(j.country)}</span><span>ℹ️ ${escapeHtml(j.conditions)}</span></div><div class="jobbottom"><span class="salary">${salaryForJob(j)}</span><button class="apply" data-apply="${escapeHtml(j.id||"demo")}">${t("apply")}</button></div></article>`).join(""):`<div class="empty">${t("noJobs")}</div>`;
}
function setMarket(m){market=m;document.querySelectorAll(".markets button").forEach(b=>b.classList.toggle("active",b.dataset.market===m));render();$("jobs").scrollIntoView({behavior:"smooth"});}
function authHeaders(){const token=localStorage.getItem("imkonjobs_token");return token?{Authorization:"Bearer "+token}:{}}
function syncSession(){const user=JSON.parse(localStorage.getItem("imkonjobs_user")||"null");$("dashboardBtn").style.display=user?"inline-block":"none";$("loginBtn").style.display=user?"none":"inline-block";$("registerBtn").style.display=user?"none":"inline-block"}
const API_BASE_URL = "https://api.imkonjobs.uz";

async function api(path, options = {}) {
  // Prepend Render domain if requesting an /api path
  const url = path.startsWith("/api") ? `${API_BASE_URL}${path}` : path;

  const r = await fetch(url, {
    credentials: "include", // Enables cross-origin cookies/auth sessions
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...authHeaders(),
      ...(options.headers || {})
    }
  });

  const d = await r.json().catch(() => ({}));
  if (!r.ok) throw Error(d.message || d.error || "API error");
  return d;
}

function uzbekLatin(value){
 const map={"А":"A","Б":"B","В":"V","Г":"G","Д":"D","Е":"E","Ё":"Yo","Ж":"J","З":"Z","И":"I","Й":"Y","К":"K","Л":"L","М":"M","Н":"N","О":"O","П":"P","Р":"R","С":"S","Т":"T","У":"U","Ф":"F","Х":"X","Ц":"Ts","Ч":"Ç","Ш":"Ş","Щ":"Ş","Ъ":"","Ы":"I","Ь":"","Э":"E","Ю":"Yu","Я":"Ya","Ў":"Ö","Қ":"Q","Ғ":"Ğ","Ҳ":"H","а":"a","б":"b","в":"v","г":"g","д":"d","е":"e","ё":"yo","ж":"j","з":"z","и":"i","й":"y","к":"k","л":"l","м":"m","н":"n","о":"o","п":"p","р":"r","с":"s","т":"t","у":"u","ф":"f","х":"x","ц":"ts","ч":"ç","ш":"ş","щ":"ş","ъ":"","ы":"i","ь":"","э":"e","ю":"yu","я":"ya","ў":"ö","қ":"q","ғ":"ğ","ҳ":"h"};
 return String(value??"").replace(/[А-ЯЁЎҚҒҲа-яёўқғҳ]/g,ch=>map[ch]??ch);
}
function renderUzbekMalumotnoma(d){
 const esc=escapeHtml, photo=d.photoData||"";
 const two=(a,b)=>`<div class="uz-pair"><div class="uz-cell"><b>${uzbekLatin(a[0])}:</b><span>${esc(uzbekLatin(a[1]||""))}</span></div><div class="uz-cell"><b>${uzbekLatin(b[0])}:</b><span>${esc(uzbekLatin(b[1]||""))}</span></div></div>`;
 const row=(label,value)=>value?`<div class="uz-row"><b>${uzbekLatin(label)}</b><span>${esc(uzbekLatin(value))}</span></div>`:"";
 const historyRows = (value) => {
  const raw = String(value || "").trim();
  if (!raw) return "";

  return raw.split(/\n+/)
    .map(line => line.trim())
    .filter(Boolean)
    .map(line => {
      let period = "";
      let description = line;
      let m;

      // Yangi format: 2010–2021-yillar — taşkilot, lavozim
      m = line.match(
        /^(\d{4})\s*[–-]\s*(\d{4}|hozirgacha)(?:-yillar?)?\s*—\s*(.*)$/i
      );

      if (m) {
        period = `${m[1]}–${m[2]}-yillar`;
        description = m[3];
      } else {
        // Eski format: taşkilot — malaka — yönaliş — 2010 — 2021
        const parts = line.split(/\s+—\s+/).map(x => x.trim());

        if (
          parts.length >= 3 &&
          /^\d{4}$/.test(parts[parts.length - 1]) &&
          /^\d{4}$/.test(parts[parts.length - 2])
        ) {
          const start = parts[parts.length - 2];
          const end = parts[parts.length - 1];

          period = `${start}–${end}-yillar`;

          const institution = parts[0];
          const specialty = parts[2] || parts[1];

          description = [institution, specialty]
            .filter(Boolean)
            .join(", ");
        } else {
          // Boşqa eski formatlar
          m = line.match(/^(\d{4})\s*yildan\s*(hozirgacha)?\s*[-–:]?\s*(.*)$/i);

          if (m) {
            period = `${m[1]}-yildan${m[2] ? " hozirgaça" : ""}`;
            description = m[3];
          }
        }
      }

      return `
        <div class="uz-history-row">
          <span class="uz-period">${escapeHtml(period)}</span>
          <span class="uz-dash">—</span>
          <span class="uz-description">${escapeHtml(description)}</span>
        </div>
      `;
    }).join("");
};

const educationHistory = historyRows(d.education);
 const employmentHistory=historyRows(d.experience);
 const languages="özbek, rus, ingliz";
 const extra=[d.phone?`Telefon raqami: ${d.phone}`:"",d.certificates||"",d.additional||""].filter(Boolean).join("\n");
 const completed = [d.educationInstitution||"",d.educationLevel==="örta"&&d.schoolYears?`(${d.schoolYears})`:""] .filter(Boolean).join(" ");
 const html=`<style>
 .uzcv{position:relative;background:#fff;color:#111;font-family:"Times New Roman",serif;font-size:12pt;line-height:1.18;padding:18mm 20mm 16mm;box-sizing:border-box;width:210mm;min-height:297mm;margin:0 auto}
 .uzcv h1{text-align:center;font-size:18pt;line-height:1.1;margin:0 28mm 7mm 0;font-weight:bold}
 .uzcv h2{text-align:center;font-size:16pt;line-height:1.15;margin:0 28mm 7mm 0;font-weight:bold}
 .uzcv .uz-headline{margin:0 36mm 5mm 0;min-height:5mm}
 .uzcv .uz-portrait{position:absolute;right:20mm;top:17mm;width:27mm;height:32mm;object-fit:cover;z-index:2}
 .uzcv .uz-top-pairs{width:100%;position:relative;z-index:1;padding-right:31mm;box-sizing:border-box}
 .uzcv .uz-pair{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);column-gap:12mm;align-items:start;margin:4mm 0}
 .uzcv .uz-cell{display:flex;flex-direction:column;gap:1.2mm;min-width:0}
 .uzcv .uz-pair b,.uzcv .uz-row b{font-weight:bold}
 .uzcv .uz-cell span{overflow-wrap:anywhere}
 .uzcv .uz-one-column {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 4mm;
}

.uzcv .uz-one-column .uz-cell {
  width: 100%;
  max-width: none;
  min-width: 0;
  text-align: left;
}
 .uzcv .uz-row{display:grid;grid-template-columns:76mm minmax(0,1fr);gap:3mm;align-items:start;margin:4mm 0}
 .uzcv .uz-main-pair {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  column-gap: 1.0mm;
  align-items: start;
  width: 100%;
  margin: 4mm 0;
}

.uzcv .uz-main-pair .uz-cell {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  width: 100%;
  min-width: 0;
  text-align: left;
}
 .uzcv .uz-main-pair .uz-cell {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  width: 100%;
  min-width: 0;
  gap: 1.0mm;
}
 .uzcv h3{text-align:center;font-size:15pt;margin:12mm 0 6mm;font-weight:bold}
 .uzcv h4{text-align:center;font-size:14pt;margin:10mm 0 5mm;font-weight:bold}
 .uzcv .uz-history-row {
  display: grid;
  grid-template-columns: 34mm 5mm minmax(0, 1fr);
  column-gap: 2mm;
  align-items: baseline;
  margin: 2mm 0;
  font-size: 12pt;
  break-inside: avoid;
}

.uzcv .uz-period {
  white-space: nowrap;
  text-align: right;
}

.uzcv .uz-dash {
  text-align: center;
}

.uzcv .uz-description {
  min-width: 0;
}
 .uzcv .uz-period{white-space:nowrap}
 .uzcv .uz-dash{text-align:center}
 .uzcv .uz-description{min-width:0}
 .uzcv .uz-extra{white-space:pre-wrap;overflow-wrap:anywhere}
 @page{size:A4;margin:0}
 @media print{.uzcv{margin:0;min-height:297mm;box-shadow:none}}
 </style><article class="uzcv"><h1>MA’LUMOTNOMA</h1><h2>${esc(uzbekLatin(d.fullName||""))}</h2>${d.headline?`<div class="uz-headline"><b>Hozirgi lavozimingiz:</b> ${esc(uzbekLatin(d.headline))}</div>`:""}${photo?`<img class="uz-portrait" src="${photo}" alt="Nomzod rasmi">`:""}
 <div class="uz-top-pairs">${two(["Tuğilgan yili",d.birthDate],["Tuğilgan joyi",d.birthPlace])}
 ${two(["Millati",d.nationality],["Partiyaviyligi",d.party||"A’zo emas"])}</div>
<div class="uz-main-pair">
  ${two(["Ma’lumoti", d.educationLevel || "—"], ["Tamomlagan", completed || "—"])}
</div>
</div> ${row("Ma’lumoti böyicha mutaxassisligi",d.specialty)}
 <div class="uz-main-pair">
  <div class="uz-cell">
    <b>Ilmiy darajasi:</b>
    <span>${esc(uzbekLatin(d.academicDegree || "Yöq"))}</span>
  </div>
  <div class="uz-cell">
    <b>Ilmiy unvoni:</b>
    <span>${esc(uzbekLatin(d.academicTitle || "Yöq"))}</span>
  </div>
</div>
 ${row("Qaysi xorijiy tillarni biladi",languages)}
 ${row("Davlat mukofotlari bilan taqdirlanganmi (qanaqa)",d.awardsHonors||"Yöq")}
 ${row("Xalq deputatlari respublika, viloyat, şahar va tuman Kengaşi deputati yoki boşqa saylanadigan organlarning a’zosimi (töliq körsatilişi lozim)",d.memberships||"Yöq")}
 <h3>MEHNAT FAOLIYATI</h3>${educationHistory}${employmentHistory}
 <h4>Qöşimça ma’lumot</h4><div class="uz-extra">${esc(uzbekLatin(extra))}</div></article>`;
 return html;
}
function openCvEditor(cv,userProfile={},candidateData={}){
 const p=candidateData.profile||{};
 const asLines=(items,mapper)=> (items||[]).map(mapper).filter(Boolean).join("\n");
 const profileContent={
  fullName:userProfile.full_name||userProfile.fullName||"",
  phone:userProfile.phone||"",
  contact:userProfile.email||"",
  address:p.address||"",
  birthDate:p.birth_date||"",
  birthPlace:p.birth_place||"",
  nationality:p.nationality||"",
  party:p.party_member?(p.party_name||"A’zo"):"A’zo emas",
  headline:p.desired_position||"",
  specialty:p.specialty||"",
  educationInstitution:p.education_institution||"",
  schoolYears:p.school_years||"",
  education: asLines(candidateData.education, x => {
  const years = x.start_year && x.end_year
    ? `${x.start_year}–${x.end_year}-yillar`
    : "";

  const details = [
    x.institution,
    x.specialty || (
      x.qualification === "Umumiy örta ta’lim maktabi"
        ? ""
        : x.qualification
    )
  ].filter(Boolean).join(", ");

  return [years, details].filter(Boolean).join(" — ");
}),
  experience: asLines(candidateData.experience, x => {
  const start = String(x.start_date || "").slice(0, 4);
  const end = x.is_current
    ? "hozirgacha"
    : String(x.end_date || "").slice(0, 4);

  const years = start
    ? `${start}${end ? "–" + end : ""}-yillar`
    : "";

  const details = [
    x.employer,
    x.position
  ].filter(Boolean).join(", ");

  return [years, details].filter(Boolean).join(" — ");
}),
  languages:asLines(candidateData.languages,x=>x.language_name),
  skills:asLines(candidateData.skills,x=>[x.skill_name,x.proficiency].filter(Boolean).join(" — ")),
  certificates:p.awards||"",
  additional:p.additional_information||"",
  photoData:candidateData.photoData||"",
  memberships:p.elected_memberships||"",
  awardsHonors:p.state_awards||"",
  educationLevel:p.education_level||"",
  educationInstitution: p.education_institution || "",
  academicDegree:p.academic_degree||"",
  academicTitle:p.academic_title||"",
  summary:[p.academic_degree,p.academic_title,p.professional_skills,p.computer_skills,p.communication_skills,p.management_skills,p.other_skills].filter(Boolean).join("\n")
 };
 const europassLanguageOptions = [
  "Özbek tili",
  "Rus tili",
  "Ingliz tili",
  "Arab tili",
  "Arman tili",
  "Azerbayjon tili",
  "Belarus tili",
  "Bengal tili",
  "Bolgar tili",
  "Bosniya tili",
  "Burm tili",
  "Chex tili",
  "Daniya tili",
  "Fin tili",
  "Fors tili",
  "Fransuz tili",
  "Gruzin tili",
  "Grek tili",
  "Hind tili",
  "Indonez tili",
  "Ibroniy tili",
  "Ispan tili",
  "Italyan tili",
  "Katalan tili",
  "Koreys tili",
  "Xitoy tili",
  "Xorvat tili",
  "Yapon tili",
  "Qozoq tili",
  "Qirg‘iz tili",
  "Latish tili",
  "Litva tili",
  "Malay tili",
  "Makedon tili",
  "Mo‘g‘ul tili",
  "Nemis tili",
  "Niderland tili",
  "Norveg tili",
  "Pashtu tili",
  "Polyak tili",
  "Portugal tili",
  "Panjob tili",
  "Rumın tili",
  "Serb tili",
  "Slovak tili",
  "Sloven tili",
  "Shved tili",
  "Tailand tili",
  "Tojik tili",
  "Turk tili",
  "Turkman tili",
  "Ukrain tili",
  "Urdu tili",
  "Vyetnam tili"
];
 const content = {
  ...(cv?.content || {}),
  ...profileContent
};
 openModal(cv?"CV şablonini tahrirlaş":"CV yaratiş",`<form id="cvBuilderForm" style="display:grid;gap:12px">
 <p class="sub">CV ma’lumotlari profilingizdan avtomatik olindi. Ma’lumotlarni özgartiriş uchun avval «Nomzod anketasi» bölimini tahrirlang.</p>
 <label>CV nomi<input name="title" required maxlength="120" value="${escapeHtml(cv?.title||"Mening CV'im")}"></label>
 <label>Şablon<select name="cvType"><option value="uz-latn">Özbekça ma’lumotnoma — lotin</option><option value="uz-cyrl">Ўзбекча маълумотнома — кирилл</option><option value="europass-en">Europass CV</option></select></label>
 <label>Köriniş<select name="visibility"><option value="private">Faqat menga körinadi</option><option value="employers">Iş beruvchilarga körsatiş</option></select></label>
 <div class="sub">F.I.Ş.: <b>${escapeHtml(content.fullName||"Profilingizda kiritilmagan")}</b><br>Telefon: ${escapeHtml(content.phone||"Profilingizda kiritilmagan")}</div>
 <h4 style="margin:8px 0 0">CV uchun qöşimça ma’lumotlar</h4>
 <p class="sub">Profilingizdagi ma’lumotlar avtomatik kiritildi. Yetişmagan yoki yangilamoqchi bölgan qismlarni şu yerning özida töldiring.</p>
  <div id="europassLanguages" style="display:none">
  <h4>Europass — Şaxsiy til könikmalari</h4>
  <label>Ona tilingiz
   <input name="europassMotherTongue" placeholder="Istalgan til nomini kiriting">
     <label>Xorijiy tillar
  <select name="europassOtherLanguage">
  <option value="" selected disabled>Tilni tanlang</option>
  ${europassLanguageOptions.map(language =>
    `<option value="${language}">${language}</option>`
  ).join("")}
</select>
</label>
<div id="europassLanguageLevels"></div>
  </label>
 </div>
 <div id="cvSchoolYearsWrap" style="display:none">
  <label>Qaysi sinfgacha tamomlagan?<select name="cvSchoolYears"><option value="">Tanlang</option><option value="9 yillik">9 yillik</option><option value="11 yillik">11 yillik</option></select></label>
 </div>
 <label>Sertifikatlar va malaka oşiriş<textarea name="cvCertificates" rows="3" placeholder="Sertifikat nomi — bergan taşkilot — yil">${escapeHtml(content.certificates||"")}</textarea></label>
 <label>${t("cvAdditional")}<textarea name="cvAdditional" rows="4" placeholder="${t("cvAdditionalPlaceholder")}">${escapeHtml(content.additional||"")}</textarea></label>
 <div style="display:flex;gap:8px;flex-wrap:wrap"><button class="btn primary" type="submit">CV ma’lumotlarini saqlaş</button><button class="btn light" id="cvProfilePrint" type="button">PDF / Çop etiş</button></div><p id="cvBuilderMessage" class="sub"></p></form>`);
const f=$("cvBuilderForm");
if(cv){
  f.elements.cvType.value=cv.cv_type;
  f.elements.visibility.value=cv.visibility;
}

const europassLanguagesWrap=$("europassLanguages");

const updateEuropassLanguages=()=>{
  europassLanguagesWrap.style.display=
    f.elements.cvType.value==="europass-en"?"block":"none";
};

const otherLanguageSelect=f.elements.europassOtherLanguage;
const languageLevelsWrap=$("europassLanguageLevels");

const updateLanguageLevels=()=>{
  const selectedLanguages=Array.from(otherLanguageSelect.selectedOptions)
    .map(option=>option.value)
    .filter(Boolean);

  languageLevelsWrap.innerHTML=selectedLanguages.map(language=>`
    <label>${language} — darajasi
      <select name="europassLevel_${language}">
        <option value="">Darajani tanlang</option>
        <option value="A1">A1</option>
        <option value="A2">A2</option>
        <option value="B1">B1</option>
        <option value="B2">B2</option>
        <option value="C1">C1</option>
        <option value="C2">C2</option>
      </select>
    </label>
  `).join("");
};

otherLanguageSelect.addEventListener("change",updateLanguageLevels);
f.elements.cvType.addEventListener("change",updateEuropassLanguages);
updateEuropassLanguages();
const syncEditorFields=()=>{
  content.certificates=f.elements.cvCertificates.value.trim();
  content.additional=f.elements.cvAdditional.value.trim();
  content.motherTongue=f.elements.europassMotherTongue.value.trim();

  if(f.elements.cvType.value==="europass-en"){
    content.europassLanguages=Array.from(
      f.elements.europassOtherLanguage.selectedOptions
    )
    .map(option=>{
      const language=option.value;
      const level=f.elements.namedItem(`europassLevel_${language}`)?.value||"";

      return {language,level};
    })
    .filter(item=>item.language);
  }
}; 
const getCvMissing=()=>{
  syncEditorFields();
  return [];
};
 $("cvProfilePrint").onclick=()=>{const missing=getCvMissing();if(missing.length){$("cvBuilderMessage").textContent="CVni tayyorlaş uchun quyidagi ma’lumotlarni kiriting: "+missing.join(", ")+". Nomzod anketasini töldiring va qayta urinib köring.";return;}const eu=f.elements.cvType.value==="europass-en";const w=window.open("","_blank");if(!w){$("cvBuilderMessage").textContent="PDF oynasi uchun pop-up ruxsatini yoqing.";return;}const html=eu?(()=>{
  const standardKeys=new Set([
    "fullName","phone","contact","address","summary",
    "experience","education","languages","languageLevels",
    "skills","certificates","additional","photoData"
  ]);

  const extraLabels={
    birthDate:"Date of birth",
    birthPlace:"Place of birth",
    nationality:"Nationality",
    educationLevel:"Education level",
    educationInstitution:"Educational institution",
    specialty:"Specialization",
    maritalStatus:"Marital status",
    gender:"Gender",
    country:"Country",
    city:"City",
    portfolio:"Portfolio",
    hobbies:"Hobbies"
  };

  const extraRows=Object.entries(content)
    .filter(([key,value])=>
      !standardKeys.has(key) &&
      value!==null &&
      value!==undefined &&
      String(value).trim()!==""
    )
    .map(([key,value])=>{
      const label=extraLabels[key] ||
        key.replace(/([A-Z])/g," $1").replace(/^./,s=>s.toUpperCase());
      const val=Array.isArray(value)
        ? value.map(x=>typeof x==="object"?JSON.stringify(x):x).join(", ")
        : typeof value==="object"
          ? JSON.stringify(value)
          : String(value);
      return `<tr><th>${escapeHtml(label)}</th><td>${escapeHtml(val)}</td></tr>`;
    });

  if(content.additional?.trim()){
    extraRows.push(
      `<tr><th>Additional information</th><td>${escapeHtml(content.additional)}</td></tr>`
    );
  }

  return `
    <h1>${escapeHtml(content.fullName||"")}</h1>
    <p>${escapeHtml([content.phone,content.contact,content.address].filter(Boolean).join(" · "))}</p>
    ${[
      ["PROFILE",content.summary],
      ["WORK EXPERIENCE",content.experience],
      ["EDUCATION AND TRAINING",content.education],
      ["LANGUAGES",content.languages||content.languageLevels],
      ["SKILLS",content.skills],
      ["CERTIFICATES",content.certificates]
    ].filter(x=>x[1]).map(([h,v])=>
      `<h2>${h}</h2><p style="white-space:pre-wrap">${escapeHtml(v)}</p>`
    ).join("")}
    <h2>ADDITIONAL INFORMATION</h2>
    <table class="eu-extra">
      ${extraRows.length?extraRows.join(""):"<tr><td>No additional information</td></tr>"}
    </table>
  `;
})():renderUzbekMalumotnoma(content);w.document.write(`<html><head><meta charset="utf-8"><title>${escapeHtml(f.elements.title.value)}</title><style>@page{size:A4;margin:16mm 17mm}body{font-family:"Times New Roman",serif;color:#000;font-size:11pt;line-height:1.18}.uzcv{position:relative}.uzcv h1{text-align:center;font-size:16pt;margin:0 0 22px}.uzcv h2{text-align:center;font-size:14pt;margin:0 0 20px}.uzcv h3,.uzcv h4{text-align:center;font-size:13pt;margin:18px 0 7px}.portrait{position:absolute;right:0;top:0;width:29mm;height:36mm;object-fit:cover}.headline{margin:0 35mm 10px 0}.twocol{display:grid;grid-template-columns:1fr;row-gap:2px}.pair{display:grid;grid-template-columns:minmax(125px,1fr) minmax(130px,1.35fr) minmax(125px,1fr) minmax(130px,1.35fr);column-gap:10px;row-gap:5px;grid-column:1/-1;margin:7px 0;align-items:start}.pair b{font-weight:700}.pair span{overflow-wrap:anywhere}.pair b:nth-child(3){margin-left:8mm}.single{display:grid;grid-template-columns:minmax(220px,42%) 1fr;column-gap:12px;align-items:start;margin:9px 0}.single b{display:block}.work{margin:7px 0 7px 28mm;text-indent:-28mm;white-space:pre-wrap;break-inside:avoid}.extra{white-space:pre-wrap}.uzcv p{margin:3px 0}@media print{body{margin:0}}</style></head><body>${html}<script>window.onload=()=>window.print()<\/script></body></html>`);w.document.close();};
 f.onsubmit=async e=>{e.preventDefault();syncEditorFields();const missing=getCvMissing();if(missing.length){$("cvBuilderMessage").textContent="CVni saqlaşdan oldin quyidagi ma’lumotlarni töldiring: "+missing.join(", ")+". Nomzod anketasini tahrirlang.";return;}const title=f.elements.title.value.trim(),cvType=f.elements.cvType.value,visibility=f.elements.visibility.value;const d={...content,cvType,phone:content.phone,certificates:content.certificates,additional:content.additional};
 try{if(cv){await api("/api/candidate/cvs/"+cv.id,{method:"PUT",body:JSON.stringify({title,visibility,content:d})});}else{const r=await api("/api/candidate/cvs",{method:"POST",body:JSON.stringify({title,cvType,languageCode:cvType==="europass-en"?"en":"uz",content:d})});cv=r.cv;await api("/api/candidate/cvs/"+cv.id,{method:"PUT",body:JSON.stringify({title,visibility,content:d})});}$("cvBuilderMessage").textContent="CV profil ma’lumotlari asosida saqlandi.";setTimeout(()=>{closeModal();showDashboard();},500);}catch(err){$("cvBuilderMessage").textContent=err.message;}};
}

function showDashboard(){const user=JSON.parse(localStorage.getItem("imkonjobs_user")||"null");if(!user)return;const title=user.role==="admin"?"Administrator paneli":user.role==="employer"?"Iş beruvchi kabineti":"Mening kabinetim";openModal(title,`<div id="dashboardContent"><p class="sub">Ma’lumotlar yuklanmoqda...</p></div><button class="btn light" id="logoutBtn" style="margin-top:14px;width:100%">Chiqiş</button>`);$("logoutBtn").onclick=()=>{localStorage.removeItem("imkonjobs_token");localStorage.removeItem("imkonjobs_user");syncSession();closeModal()};loadDashboard(user)}
async function loadDashboard(user){const box=$("dashboardContent");try{
 
if(user.role==="admin"){
  const stats=await api("/api/admin/overview");
  const jobs=await api("/api/admin/jobs?status=all");
  console.log("ADMIN JOBS:", jobs);

  box.innerHTML=`
    <div class="trust">
      <div><b>${stats.users}</b><span>Foydalanuvchilar</span></div>
      <div><b>${stats.jobs}</b><span>Vakansiyalar</span></div>
      <div><b>${stats.pendingJobs}</b><span>Kutilayotgan</span></div>
    </div>

    <button class="btn primary" id="newJobBtn" type="button">＋ Vakansiya qo‘şiş</button>

    <form id="jobForm" style="display:none;gap:10px;margin:16px 0;padding:14px;border:1px solid var(--line);border-radius:12px">
      <h4>Yangi vakansiya — IMKONJOBS</h4>
      <label>Lavozim nomi<input name="title" required maxlength="180"></label>
      <label>Iş joyi<select name="market" required><option value="local">Özbekistonda</option><option value="abroad">Xorijda</option></select></label>
      <label>Davlat<input name="country" required value="Özbekiston"></label>
      <label>Şahar<input name="city"></label>
      <label>Kasb toifasi<input name="category" required></label>
      <label>Iş turi<select name="employmentType">
        <option value="full_time">Töliq iş kuni</option>
        <option value="part_time">Yarim kunlik</option>
        <option value="remote">Masofaviy</option>
        <option value="contract">Şartnoma asosida</option>
        <option value="temporary">Vaqtinçalik</option>
      </select></label>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px">
        <label>Maoş (dan)<input name="salaryMin" type="number" min="0" step="0.01"></label>
        <label>Maoş (gaça)<input name="salaryMax" type="number" min="0" step="0.01"></label>
      </div>
      <label>Valyuta<select name="salaryCurrency">
        <option value="UZS">UZS — söm</option>
        <option value="USD">USD — dollar</option>
        <option value="EUR">EUR — yevro</option>
        <option value="RUB">RUB — rubl</option>
        <option value="PLN">PLN — zloty</option>
        <option value="TRY">TRY — lira</option>
        <option value="AED">AED — dirham</option>
        <option value="CAD">CAD — Kanada dollari</option>
        <option value="CHF">CHF — frank</option>
        <option value="JPY">JPY — iyena</option>
        <option value="KRW">KRW — von</option>
      </select></label>
      <label>Vakansiya tavsifi<textarea name="description" rows="4" required></textarea></label>
      <label>Talablar<textarea name="requirements" rows="3"></textarea></label>
      <label>Til talablari<input name="languageRequirements"></label>
      <label><input name="visaSupport" type="checkbox" value="true" style="width:auto"> Viza böyiça yordam mavjud</label>
      <button class="btn primary" type="submit">Saytda e’lon qiliş</button>
      <button class="btn light" id="cancelJobBtn" type="button">Bekor qiliş</button>
      <p id="jobFormMessage" class="sub"></p>
    </form>

    <h4>Barcha vakansiyalar</h4>
    ${jobs.data.length ? jobs.data.map(j=>`
      <article class="job">
        <b>${escapeHtml(j.title)}</b>
        <p class="sub">${escapeHtml(j.company_name)} · ${escapeHtml(j.country)} · ${escapeHtml(j.status)}</p>
        
<div class="jobbottom">
  ${j.status==="pending" ? `
    <button class="apply" data-moderate="published" data-id="${j.id}">Tasdiqlaş</button>
    <button class="apply" data-moderate="rejected" data-id="${j.id}">Rad etiş</button>
  ` : ""}
  <button class="apply" data-edit-job="${j.id}">Tahrirlash</button>
  <button class="apply" data-delete-job="${j.id}">O‘chirish</button>
</div>

      </article>
    `).join("") : "<p class='sub'>Vakansiyalar yöq.</p>"}
  `;

  box.querySelectorAll("[data-moderate]").forEach(b=>b.onclick=async()=>{
    try {
      await api("/api/admin/jobs/"+b.dataset.id+"/moderate",{
        method:"PATCH",
        body:JSON.stringify({status:b.dataset.moderate})
      });
      loadDashboard(user);
    } catch(e) { alert(e.message); }
  });
  
  box.querySelectorAll("[data-delete-job]").forEach(b=>b.onclick=async()=>{
    if(!confirm("Bu vakansiyani butunlay o‘chirmoqchimisiz?")) return;

    try {
      await api("/api/admin/jobs/"+b.dataset.deleteJob,{
        method:"DELETE"
      });
      loadDashboard(user);
    } catch(e) {
      alert(e.message);
    }
  });

  box.querySelectorAll("[data-edit-job]").forEach(b=>b.onclick=async()=>{
    
const job=jobs.data.find(j=>String(j.id)===b.dataset.editJob);
if(!job) return;

const title=prompt("Vakansiya nomi:",job.title);
if(title===null || !title.trim()) return;

const description=prompt("Vakansiya tavsifi:",job.description || "");
if(description===null || !description.trim()) return;

const country=prompt("Davlat:",job.country);
if(country===null || !country.trim()) return;

const city=prompt("Shahar:",job.city || "");
if(city===null) return;

const category=prompt("Kasb toifasi:",job.category || "");
if(category===null || !category.trim()) return;

const market=prompt("Ish joyi: local yoki abroad",job.market);
if(market===null || !["local","abroad"].includes(market)) return;

try {
  await api("/api/admin/jobs/"+job.id,{
    method:"PATCH",
    body:JSON.stringify({
  title,
  description,
  country,
  city,
  category,
  market,
  employmentType: job.employment_type || "full_time",
  salaryMin: job.salary_min,
  salaryMax: job.salary_max,
  salaryCurrency: job.salary_currency,
  salaryPeriod: job.salary_period || "month",
  visaSupport: job.visa_support,
  languageRequirements: job.language_requirements,
  requirements: job.requirements
})
  });

  alert("Vakansiya tahrirlandi.");
  loadDashboard(user);
} catch(e) {
  alert(e.message);
}
});

 } else if(user.role==="employer"){const [company,jobs,apps]=await Promise.all([api("/api/employer/company"),api("/api/employer/jobs"),api("/api/employer/applications")]);box.innerHTML=company?`<h4>${escapeHtml(company.name)}</h4><p class="sub">${jobs.data.length} ta vakansiya · ${apps.data.length} ta ariza</p><button class="btn primary" id="newJobBtn" type="button">＋ Vakansiya qöşiş</button><form id="jobForm" style="display:none;gap:10px;margin:16px 0;padding:14px;border:1px solid var(--line);border-radius:12px"><h4>Yangi vakansiya</h4><label>Lavozim nomi<input name="title" required maxlength="180" placeholder="Masalan: Dasturçi"></label><label>Iş joyi<select name="market" required><option value="local">Özbekistonda</option><option value="abroad">Xorijda</option></select></label><label>Davlat<input name="country" required value="Özbekiston" placeholder="Davlat"></label><label>Şahar<input name="city" placeholder="Şahar"></label><label>Kasb toifasi<input name="category" required placeholder="Masalan: IT"></label><label>Iş turi<select name="employmentType"><option value="full_time">Töliq iş kuni</option><option value="part_time">Yarim kunlik</option><option value="remote">Masofaviy</option><option value="contract">Şartnoma asosida</option><option value="temporary">Vaqtinçalik</option></select></label><div style="display:grid;grid-template-columns:1fr 1fr;gap:8px"><label>Maoş (dan)<input name="salaryMin" type="number" min="0" step="0.01"></label><label>Maoş (gaça)<input name="salaryMax" type="number" min="0" step="0.01"></label></div><label>Valyuta<select name="salaryCurrency"><option value="UZS">UZS — söm</option><option value="USD">USD — dollar</option><option value="EUR">EUR — yevro</option><option value="RUB">RUB — rubl</option><option value="PLN">PLN — zloty</option><option value="TRY">TRY — lira</option><option value="AED">AED — dirham</option><option value="CAD">CAD — Kanada dollari</option><option value="CHF">CHF — frank</option><option value="JPY">JPY — iyena</option><option value="KRW">KRW — von</option></select></label><label>Vakansiya tavsifi<textarea name="description" rows="4" required placeholder="Vazifalar va iş şaroitlari"></textarea></label><label>Talablar<textarea name="requirements" rows="3" placeholder="Nomzodga qöyiladigan talablar"></textarea></label><label>Til talablari<input name="languageRequirements" placeholder="Masalan: Ingliz tili B1"></label><label><input name="visaSupport" type="checkbox" value="true" style="width:auto"> Viza böyiça yordam mavjud</label><button class="btn primary" type="submit">Tekşiruvga yuboriş</button><button class="btn light" id="cancelJobBtn" type="button">Bekor qiliş</button><p id="jobFormMessage" class="sub"></p></form><h4>Vakansiyalar</h4>${jobs.data.map(j=>`<article class="job"><b>${escapeHtml(j.title)}</b><p class="sub">${escapeHtml(j.country)} · ${escapeHtml(j.status)} · ${j.applications_count} ariza</p></article>`).join("")||"<p class='sub'>Vakansiya hali yöq.</p>"}<h4>Nomzodlar</h4>${apps.data.map(a=>`<article class="job"><b>${escapeHtml(a.full_name)}</b><p class="sub">${escapeHtml(a.job_title)} · ${escapeHtml(a.status)}</p><p class="sub">${escapeHtml(a.email||a.phone||"")}</p><p class="sub">${a.cv_count||0} ta oçiq CV</p><button class="btn light" type="button" data-employercv="${a.id}" ${!(a.cv_count>0)?"disabled":""}>CV köriş / PDF</button><select data-appstatus="${a.id}" class="field"><option value="viewed">Körildi</option><option value="şortlisted">Saralandi</option><option value="rejected">Rad etildi</option><option value="accepted">Qabul qilindi</option></select></article>`).join("")||"<p class='sub'>Arizalar yöq.</p>"}`:`<h4>Kompaniya profilini yarating</h4><form id="companyForm"><label>Kompaniya nomi<input name="name" required></label><label>Veb-sayt<input name="website"></label><label>Davlat<input name="country" value="Uzbekistan"></label><label>Şahar<input name="city"></label><label>Tavsif<textarea name="description"></textarea></label><button class="btn primary">Saqlaş</button></form>`;
 
const newJobBtn=$("newJobBtn"), jobForm=$("jobForm");

if(newJobBtn&&jobForm){
  newJobBtn.onclick=()=>{
    jobForm.style.display="grid";
    newJobBtn.style.display="none";
  };

  const countryInput=jobForm.querySelector("[name=country]");
  const currencyInput=jobForm.querySelector("[name=salaryCurrency]");

  if(countryInput&&currencyInput){
    countryInput.addEventListener("change",()=>{
      const code=currencyForCountry(countryInput.value);
      if([...currencyInput.options].some(o=>o.value===code)){
        currencyInput.value=code;
      }
    });
  }

  const cancel=$("cancelJobBtn");
  cancel.onclick=()=>{
    jobForm.reset();
    jobForm.style.display="none";
    newJobBtn.style.display="inline-block";
  };

  jobForm.onsubmit=async e=>{
    e.preventDefault();
    const f=new FormData(jobForm);
    const payload=Object.fromEntries(f);
    payload.salaryMin=payload.salaryMin||null;
    payload.salaryMax=payload.salaryMax||null;
    payload.visaSupport=f.has("visaSupport");

    try{
      await api("/api/jobs",{
        method:"POST",
        body:JSON.stringify(payload)
      });

      alert(user.role==="admin"
        ? "Vakansiya IMKONJOBS nomidan saytda e’lon qilindi."
        : "Vakansiya tekshiruvga yuborildi. Administrator tasdiqlagach saytda ko‘rinadi."
      );

      showDashboard();
    }catch(err){
      $("jobFormMessage").textContent=
        err.message==="COMPANY_PROFILE_REQUIRED"
          ? "Avval kompaniya profilini yarating."
          : err.message;
    }
  };
}

 const cf=$("companyForm");if(cf)cf.onsubmit=async e=>{e.preventDefault();const f=new FormData(cf);try{await api("/api/employer/company",{method:"POST",body:JSON.stringify(Object.fromEntries(f))});showDashboard()}catch(e){alert(e.message)}};
 box.querySelectorAll("[data-employercv]").forEach(b=>b.onclick=async()=>{try{const r=await api("/api/employer/applications/"+b.dataset.employercv+"/cvs");const cv=(r.data||[])[0];if(!cv){alert("Nomzod iş beruvçilarga oçiq CV joylaştirmagan.");return;}const d=cv.content||{};const isEu=cv.cv_type==="europass-en";const uzAdditional=[d.phone?`Телефон рақами: ${d.phone}`:"",d.certificates?`Сертификатлар ва малака ошириш:\n${d.certificates}`:"",d.additional].filter(Boolean).join("\n\n");const blocks=isEu?[["PROFILE",d.summary],["WORK EXPERIENCE",d.experience],["EDUCATION AND TRAINING",d.education],["LANGUAGES",d.languages||d.languageLevels],["SKILLS",d.skills],["CERTIFICATES",d.certificates]]:[];const uzHtml=!isEu?renderUzbekMalumotnoma(d):"";openModal(escapeHtml(cv.title),`${isEu?`<h3>${escapeHtml(d.fullName||"")}</h3>${blocks.filter(x=>x[1]).map(([h,v])=>`<section><h4>${h}</h4><p style="white-space:pre-wrap">${escapeHtml(v)}</p></section>`).join("")}`:`<div class="cv-preview-frame">${uzHtml}</div>`}<button class="btn primary" id="employerCvPrint" type="button">PDF / Çop etiş</button>`);$("employerCvPrint").onclick=()=>{const w=window.open("","_blank");if(!w)return;const html=isEu?`<h1>${escapeHtml(d.fullName||"")}</h1>${blocks.filter(x=>x[1]).map(([h,v])=>`<h2>${h}</h2><p>${escapeHtml(v)}</p>`).join("")}`:uzHtml;w.document.write(`<html><head><meta charset="utf-8"><title>${escapeHtml(cv.title)}</title><style>@page{size:A4;margin:16mm 17mm}body{font-family:"Times New Roman",serif;color:#000;font-size:11pt;line-height:1.18}.uzcv{position:relative}.uzcv h1{text-align:center;font-size:16pt;margin:0 0 22px}.uzcv h2{text-align:center;font-size:14pt;margin:0 0 20px}.uzcv h3,.uzcv h4{text-align:center;font-size:13pt;margin:18px 0 7px}.portrait{position:absolute;right:0;top:0;width:29mm;height:36mm;object-fit:cover}.twocol{display:grid;grid-template-columns:1fr;row-gap:2px}.pair{display:grid;grid-template-columns:minmax(125px,1fr) minmax(130px,1.35fr) minmax(125px,1fr) minmax(130px,1.35fr);column-gap:10px;row-gap:5px;grid-column:1/-1;margin:7px 0;align-items:start}.pair b{font-weight:700}.pair span{overflow-wrap:anywhere}.pair b:nth-child(3){margin-left:8mm}.single{display:grid;grid-template-columns:minmax(220px,42%) 1fr;column-gap:12px;align-items:start;margin:9px 0}.single b{display:block}.work{margin:7px 0 7px 28mm;text-indent:-28mm;white-space:pre-wrap;break-inside:avoid}.extra{white-space:pre-wrap}@media print{body{margin:0}}</style></head><body>${html}<script>window.onload=()=>window.print()<\/script></body></html>`);w.document.close();};}catch(e){alert(e.message)}});box.querySelectorAll("[data-appstatus]").forEach(sel=>sel.onchange=async()=>{try{await api("/api/employer/applications/"+sel.dataset.appstatus,{method:"PATCH",body:JSON.stringify({status:sel.value})})}catch(e){alert(e.message)}});
 }else{const [userProfile,apps,candidate]=await Promise.all([api("/api/profile/me"),api("/api/profile/applications"),api("/api/candidate/me")]);const p = candidate.profile || {};

const educationItems = candidate.education || [];
const schoolItem = educationItems.find(x =>
  String(x.qualification || "").toLowerCase().includes("umumiy örta")
  || String(x.institution || "").toLowerCase().includes("maktab")
) || {};

const extraEducationItems = educationItems.filter(x => x !== schoolItem);

box.innerHTML = `<h4>${escapeHtml(userProfile.full_name)}</h4><p class="sub">${escapeHtml(userProfile.email||userProfile.phone||"")} · Iş izlovşi</p><h4>Nomzod anketasi</h4><p class="sub">Ma’lumotlaringizni bir marta kiriting. Keyingi bosqişda şu profil asosida Özbekiston va Europass CV yaratiladi.</p><form id="candidateForm" style="display:grid;gap:10px"><label>CV tili<select name="cvLanguage"><option value="uz-latn">özbekça — lotin</option><option value="uz-cyrl">Ўзбекча — кирилл</option><option value="ru">Русский</option><option value="en">English</option><option value="de">Deutsch</option></select></label><label>Tuğilgan sana</label>
<div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:8px">
  <select name="birthYear" required>
    <option value="">Yil</option>
    ${Array.from({length:80},(_,i)=>{const y=new Date().getFullYear()-i;return `<option value="${y}">${y}</option>`}).join("")}
  </select>
  <select name="birthMonth" required>
    <option value="">Oy</option>
    ${["Yanvar","Fevral","Mart","Aprel","May","Iyun","Iyul","Avgust","Sentabr","Oktabr","Noyabr","Dekabr"].map((m,i)=>`<option value="${i+1}">${m}</option>`).join("")}
  </select>
  <select name="birthDay" required>
    <option value="">Kun</option>
    ${Array.from({length:31},(_,i)=>`<option value="${i+1}">${i+1}</option>`).join("")}
  </select>
</div><label>Tuğilgan joy<input name="birthPlace" value="${escapeHtml(p.birth_place||"")}"></label><label>Millati (ixtiyoriy)<input name="nationality" value="${escapeHtml(p.nationality||"")}"></label><label>Partiyaga a’zoligi bormi?<select name="partyMember" id="partyMember"><option value="no" ${p.party_member?"":"selected"}>Yöq, heç qaysi partiyaga a’zo emas</option><option value="yes" ${p.party_member?"selected":""}>Ha</option></select></label><label id="partyNameWrap" style="display:none">Qaysi siyosiy partiya a’zosi?<input name="partyName" value="${escapeHtml(p.party_name||"")}" placeholder="Partiya nomini kiriting"></label><label>Fuqaroligi<input name="citizenship" value="${escapeHtml(p.citizenship||"")}"></label><label>Yaşaş manzilingiz<input name="address" value="${escapeHtml(p.address||"")}"></label><label>Hozirgi lavozimingiz<input name="desiredPosition" value="${escapeHtml(p.desired_position||"")}"></label></label><label>işlamoqçi bölgan davlat<input name="desiredCountry" value="${escapeHtml(p.desired_country||"")}"></label><label>Ma’lumoti<select name="educationLevel" id="educationLevel" required><option value="">Tanlang</option><option value="Oliy" ${p.education_level==="Oliy"?"selected":""}>Oliy</option><option value="örta maxsus" ${p.education_level==="örta maxsus"?"selected":""}>örta maxsus</option><option value="örta" ${p.education_level==="örta"?"selected":""}>örta</option></select></label><label>Tamomlagan ta’lim muassasasi<input name="educationInstitution" id="educationInstitution" required placeholder="OTM, texnikum, kollej yoki maktab nomi" value="${escapeHtml(p.education_institution||"")}"></label><label id="schoolYearsWrap" style="display:none">Maktabni neça yillik tamomlagansiz?<select name="schoolYears" id="schoolYears"><option value="">Tanlang</option><option value="9 yillik" ${p.school_years==="9 yillik"?"selected":""}>9 yillik</option><option value="11 yillik" ${p.school_years==="11 yillik"?"selected":""}>11 yillik</option></select></label><label>Mutaxassislik<input name="specialty" value="${escapeHtml(p.specialty||"")}"></label><label>Ilmiy daraja / unvon<input name="academicDegree" value="${escapeHtml(p.academic_degree||"")}"></label>
    <div id="educationList">
    <div class="job" data-education-item data-school="true"
         style="display:grid;gap:10px">
      <b>1. Umumiy örta ta’lim</b>

      <input type="hidden" data-education-type
             value="Umumiy örta ta’lim maktabi">

      <label>Maktab raqami
        <input data-school-number required maxlength="20"
          value="${escapeHtml((schoolItem.institution || "").match(/№\s*(.*)$/)?.[1] || "")}"
          placeholder="Masalan: 15">
      </label>

      <label>Öqigan yillari</label>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px">
        <select data-edu-start required>
          <option value="">Boşlaniş yili</option>
          ${Array.from({length:new Date().getFullYear()-1959},(_,i)=>new Date().getFullYear()-i).map(y=>`<option value="${y}" ${String(schoolItem.start_year||"")===String(y)?"selected":""}>${y}</option>`).join("")}
        </select>
        <select data-edu-end required>
          <option value="">Tugaş yili</option>
          ${Array.from({length:new Date().getFullYear()-1959},(_,i)=>new Date().getFullYear()-i).map(y=>`<option value="${y}" ${String(schoolItem.end_year||"")===String(y)?"selected":""}>${y}</option>`).join("")}
        </select>
      </div>

      <label>Qaysi sinfgacha öqigan?
        <select data-school-grade required>
          <option value="">Sinfni tanlang</option>
          <option value="9-sinf" ${schoolItem.specialty==="9-sinf"?"selected":""}>9-sinf</option>
          <option value="10-sinf" ${schoolItem.specialty==="10-sinf"?"selected":""}>10-sinf</option>
          <option value="11-sinf" ${schoolItem.specialty==="11-sinf"?"selected":""}>11-sinf</option>
        </select>
      </label>
    </div>

    ${extraEducationItems.map((x,i)=>`
      <div class="job" data-education-item style="display:grid;gap:10px">
        <b>${i+2}. Ta’lim muassasasi</b>

        <label>Muassasa turi
          <select data-education-type required>
            ${["Litsey","Kollej","Texnikum","Universitet"].map(v=>`<option value="${v}" ${x.qualification===v?"selected":""}>${v}</option>`).join("")}
          </select>
        </label>

        <label>Öqigan yillari</label>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px">
          <select data-edu-start required>
            <option value="">Boşlaniş yili</option>
            ${Array.from({length:new Date().getFullYear()-1959},(_,i)=>new Date().getFullYear()-i).map(y=>`<option value="${y}" ${String(x.start_year||"")===String(y)?"selected":""}>${y}</option>`).join("")}
          </select>
          <select data-edu-end required>
            <option value="">Tugaş yili</option>
            ${Array.from({length:new Date().getFullYear()-1959},(_,i)=>new Date().getFullYear()-i).map(y=>`<option value="${y}" ${String(x.end_year||"")===String(y)?"selected":""}>${y}</option>`).join("")}
          </select>
        </div>

        <label>Muassasa nomi
          <input data-edu-institution required maxlength="200"
            value="${escapeHtml(x.institution||"")}"
            placeholder="Ta’lim muassasasi nomi">
        </label>

        <label>Yönalişi
          <input data-edu-specialty required maxlength="180"
            value="${escapeHtml(x.specialty||"")}"
            placeholder="Yönalişingiz">
        </label>

        <button type="button" class="btn light" data-remove-education>
          Ta’lim muassasasini öçiriş
        </button>
      </div>
    `).join("")}
  </div>

  <button type="button" class="btn light" id="addEducation">
    ＋ Ta’lim muassasasi qöşiş
  </button>
</div><div id="experienceSection" style="display:grid;gap:12px">
  <h4 style="margin:8px 0 0">Mehnat faoliyati</h4>

  <div id="experienceList">
    ${candidate.experience.map((x,i)=>`
      <div class="job" data-experience-item style="display:grid;gap:10px">
        <b>${i+1}. Iş joyi</b>

        <label>Işlagan yillari</label>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px">
          <select data-start-year required>
            <option value="">Boşlaniş yili</option>
            ${Array.from({length:new Date().getFullYear()-1959},(_,n)=>new Date().getFullYear()-n).map(y=>`<option value="${y}" ${String(x.start_date||"").slice(0,4)==String(y)?"selected":""}>${y}</option>`).join("")}
          </select>

          <select data-end-year ${x.is_current?"disabled":""}>
            <option value="">Tugaş yili</option>
            ${Array.from({length:new Date().getFullYear()-1959},(_,n)=>new Date().getFullYear()-n).map(y=>`<option value="${y}" ${String(x.end_date||"").slice(0,4)==String(y)?"selected":""}>${y}</option>`).join("")}
          </select>
        </div>

        <label>
          <input type="checkbox" data-current ${x.is_current?"checked":""} style="width:auto">
          Hozirgacha işlayapman
        </label>

        <label>Davlat / Taşkilot nomi
          <input data-employer required maxlength="200"
            value="${escapeHtml(x.employer||x.country||"")}"
            placeholder="Masalan: Koreya yoki Sofs MChJ">
        </label>

        <label>Lavozimi
          <input data-position required maxlength="180"
            value="${escapeHtml(x.position||"")}"
            placeholder="Masalan: Svarşik yoki Dasturçi">
        </label>

        <button type="button" class="btn light" data-remove-experience>
          Iş joyini öçiriş
        </button>
      </div>
    `).join("")}
  </div>

  <button type="button" class="btn light" id="addExperience">
    ＋ Iş joyi qöşiş
  </button>
</div><label>Tillar va darajalar<textarea name="languagesText" rows="3" placeholder="Masalan: özbek — ona tili; Ingliz — B2; Rus — B1">${escapeHtml(candidate.languages.map(x=>x.language_name+(x.is_native?" — ona tili":" — "+[x.listening_level,x.reading_level,x.interaction_level,x.production_level,x.writing_level].filter(Boolean).join("/"))).join("\n"))}</textarea></label><label>Kasbiy könikmalar<textarea name="professionalSkills">${escapeHtml(p.professional_skills||"")}</textarea></label><label>Kompyuter könikmalari<textarea name="computerSkills">${escapeHtml(p.computer_skills||"")}</textarea></label><label>Muloqot va boşqaruv könikmalari<textarea name="communicationSkills">${escapeHtml(p.communication_skills||"")}</textarea></label><label>Sertifikatlar va malaka oşiriş<textarea name="awards" rows="3" placeholder="Sertifikat nomi — taşkilot — yil">${escapeHtml(p.awards||"")}</textarea></label><label>Qöşimça ma’lumot<textarea name="additionalInformation">${escapeHtml(p.additional_information||"")}</textarea></label><label>CV uçun rasm (majburiy)<input id="candidatePhoto" type="file" accept="image/jpeg,image/png,image/webp" ${candidate.hasPhoto?"":"required"}></label><p class="sub">${candidate.hasPhoto?"Rasm yuklangan. Yangi rasm tanlasangiz almaştiriladi.":"JPG, PNG yoki WEBP, 2 MB gaça."}</p><button class="btn primary" type="submit">Anketani saqlaş</button><p id="candidateMessage" class="sub"></p></form><h4>Yuborilgan arizalar</h4>${apps.data.map(a=>`<article class="job"><b>${escapeHtml(a.title)}</b><p class="sub">${escapeHtml(a.company_name)} · ${escapeHtml(a.country)} · ${escapeHtml(a.status)}</p></article>`).join("")||"<p class='sub'>Hozirça arizalar yöq.</p>"}`;const cf=$("candidateForm");const experienceList = $("experienceList");
const educationList = $("educationList");

function educationYearOptions(selected = "") {
  const currentYear = new Date().getFullYear();

  return `<option value="">Yilni tanlang</option>` +
    Array.from(
      { length: currentYear - 1959 },
      (_, i) => currentYear - i
    ).map(year =>
      `<option value="${year}" ${String(selected) === String(year) ? "selected" : ""}>${year}</option>`
    ).join("");
}

function addEducationItem(data = {}) {
  const item = document.createElement("div");
  item.className = "job";
  item.dataset.educationItem = "";
  item.style.cssText = "display:grid;gap:10px";

  item.innerHTML = `
    <b>Ta’lim muassasasi</b>

    <label>Muassasa turi
      <select data-education-type required>
        <option value="">Tanlang</option>
        <option value="Litsey">Litsey</option>
        <option value="Kollej">Kollej</option>
        <option value="Texnikum">Texnikum</option>
        <option value="Universitet">Universitet</option>
      </select>
    </label>

    <label>Öqigan yillari</label>
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px">
      <select data-edu-start required>
        ${educationYearOptions(data.start_year)}
      </select>
      <select data-edu-end required>
        ${educationYearOptions(data.end_year)}
      </select>
    </div>

    <label>Muassasa nomi
      <input data-edu-institution required maxlength="200"
        placeholder="Ta’lim muassasasi nomi">
    </label>

    <label>Yönalişi
      <input data-edu-specialty required maxlength="180"
        placeholder="Yönalişingiz">
    </label>

    <button type="button" class="btn light" data-remove-education>
      Ta’lim muassasasini öçiriş
    </button>
  `;

  educationList.appendChild(item);
  updateEducationNumbers();
}

function updateEducationNumbers() {
  educationList.querySelectorAll("[data-education-item]")
    .forEach((item, index) => {
      item.querySelector("b").textContent =
        index === 0
          ? "1. Umumiy örta ta’lim"
          : `${index + 1}. Ta’lim muassasasi`;
    });
}

$("addEducation").onclick = () => addEducationItem();

educationList.addEventListener("click", event => {
  const button = event.target.closest("[data-remove-education]");
  if (!button) return;

  button.closest("[data-education-item]").remove();
  updateEducationNumbers();
});

function experienceYearOptions(selected = "") {
  const currentYear = new Date().getFullYear();

  return `<option value="">Yilni tanlang</option>` +
    Array.from(
      { length: currentYear - 1959 },
      (_, i) => currentYear - i
    ).map(year =>
      `<option value="${year}" ${String(selected) === String(year) ? "selected" : ""}>${year}</option>`
    ).join("");
}

function addExperienceItem(data = {}) {
  const item = document.createElement("div");

  item.className = "job";
  item.dataset.experienceItem = "";
  item.style.cssText = "display:grid;gap:10px";

  const startYear = String(data.start_date || "").slice(0, 4);
  const endYear = String(data.end_date || "").slice(0, 4);

  item.innerHTML = `
    <b>Iş joyi</b>

    <label>Işlagan yillari</label>

    <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px">
      <select data-start-year required>
        ${experienceYearOptions(startYear)}
      </select>

      <select data-end-year ${data.is_current ? "disabled" : ""}>
        ${experienceYearOptions(endYear)}
      </select>
    </div>

    <label>
      <input type="checkbox" data-current
        ${data.is_current ? "checked" : ""}
        style="width:auto">
      Hozirgacha işlayapman
    </label>

    <label>Davlat / Taşkilot nomi
      <input data-employer required maxlength="200"
        value="${escapeHtml(data.employer || data.country || "")}"
        placeholder="Davlat yoki taşkilot nomi">
    </label>

    <label>Lavozimi
      <input data-position required maxlength="180"
        value="${escapeHtml(data.position || "")}"
        placeholder="Lavozimingiz">
    </label>

    <button type="button" class="btn light" data-remove-experience>
      Iş joyini öçiriş
    </button>
  `;

  experienceList.appendChild(item);
  updateExperienceNumbers();
}

function updateExperienceNumbers() {
  experienceList.querySelectorAll("[data-experience-item]")
    .forEach((item, index) => {
      item.querySelector("b").textContent = `${index + 1}. Iş joyi`;
    });
}

$("addExperience").onclick = () => addExperienceItem();

experienceList.addEventListener("change", event => {
  if (event.target.matches("[data-current]")) {
    const item = event.target.closest("[data-experience-item]");
    const endYear = item.querySelector("[data-end-year]");

    endYear.disabled = event.target.checked;

    if (event.target.checked) {
      endYear.value = "";
    }
  }
});

experienceList.addEventListener("click", event => {
  const button = event.target.closest("[data-remove-experience]");
  if (!button) return;

  button.closest("[data-experience-item]").remove();
  updateExperienceNumbers();
});const partyMember=cf.elements.partyMember,partyNameWrap=$("partyNameWrap"),partyName=cf.elements.partyName;const updatePartyField=()=>{const yes=partyMember.value==="yes";partyNameWrap.style.display=yes?"block":"none";partyName.required=yes;if(!yes)partyName.value="";};partyMember.addEventListener("change",updatePartyField);updatePartyField();const eduLevel=cf.elements.educationLevel,schoolWrap=$("schoolYearsWrap"),schoolSelect=cf.elements.schoolYears,eduInstitution=cf.elements.educationInstitution;const updateEducationFields=()=>{const isSchool=eduLevel.value==="örta";schoolWrap.style.display=isSchool?"block":"none";schoolSelect.required=isSchool;eduInstitution.placeholder=eduLevel.value==="Oliy"?"Qaysi universitet yoki institutni tamomlagansiz?":eduLevel.value==="örta maxsus"?"Qaysi texnikum yoki kasb-hunar kollejini tamomlagansiz?":"Qaysi maktabni tamomlagansiz?";};eduLevel.addEventListener("change",updateEducationFields);updateEducationFields();cf.insertAdjacentHTML("beforebegin",`<section class="sidecard" id="cvLibrary" style="margin:16px 0"><h3>CV Builder</h3><p class="sub">Europass va özbekça ma’lumotnomani yarating, saqlang va PDF oling.</p><button class="btn primary" id="createCvBtn" type="button">＋ CV yaratiş</button><div id="cvLibraryList" class="list" style="margin-top:12px"></div></section>`);cf.elements.cvLanguage.value=p.cv_language||"uz-latn";
  const refreshCvLibrary=async()=>{try{const data=await api("/api/candidate/cvs");const list=$("cvLibraryList");list.innerHTML=(data.cvs||[]).map(cv=>`<article class="job"><b>${escapeHtml(cv.title)}</b><p class="sub">${escapeHtml(cv.cv_type)} · ${cv.visibility==="employers"?"Iş beruvçilarga oçiq":"Maxfiy"}</p><button class="btn light" type="button" data-editcv="${cv.id}">Tahrirlaş</button><button class="btn light" type="button" data-delcv="${cv.id}">öçiriş</button></article>`).join("")||"<p class='sub'>Hozirça CV yöq.</p>";list.querySelectorAll("[data-editcv]").forEach(b=>b.onclick=()=>openCvEditor((data.cvs||[]).find(x=>String(x.id)===b.dataset.editcv),userProfile,candidate));list.querySelectorAll("[data-delcv]").forEach(b=>b.onclick=async()=>{if(confirm("CV öçirilsinmi?")){await api("/api/candidate/cvs/"+b.dataset.delcv,{method:"DELETE"});refreshCvLibrary();}});}catch(e){$("cvLibraryList").textContent="CV röyxatini yuklab bölmadi: "+e.message;}};$("createCvBtn").onclick=()=>openCvEditor(null,userProfile,candidate);refreshCvLibrary();
  cf.onsubmit=async e=>{
  e.preventDefault();
  const f = new FormData(cf);
  const birthYear=Number(f.get("birthYear"));
const birthMonth=Number(f.get("birthMonth"));
const birthDay=Number(f.get("birthDay"));
const birthDate=birthYear&&birthMonth&&birthDay
  ? `${birthYear}-${String(birthMonth).padStart(2,"0")}-${String(birthDay).padStart(2,"0")}`
  : "";
if(!birthDate){$("candidateMessage").textContent="Tuğilgan sana: yil, oy va kunni tanlang.";return;}const lines = v =>
  String(v || "")
    .split("\n")
    .map(x => x.trim())
    .filter(Boolean);

// Ta'lim tarixini alohida maydonlardan yig'iş
let educationError = "";

const edu = [...educationList.querySelectorAll("[data-education-item]")]
  .map((item, index) => {
    const startYear = item.querySelector("[data-edu-start]").value;
    const endYear = item.querySelector("[data-edu-end]").value;

    if (!startYear || !endYear) {
      educationError = "Ta’lim uçun boşlaniş va tugaş yilini tanlang.";
      return null;
    }

    if (Number(endYear) < Number(startYear)) {
      educationError = "Ta’lim tugagan yili boşlaniş yilidan oldin bölişi mumkin emas.";
      return null;
    }

    if (item.dataset.school === "true") {
      const number = item.querySelector("[data-school-number]").value.trim();
      const grade = item.querySelector("[data-school-grade]").value;

      if (!number || !grade) {
        educationError = "Maktab raqami va öqigan sinfingizni kiriting.";
        return null;
      }

      return {
        qualification: "Umumiy örta ta’lim maktabi",
        institution: `Umumiy örta ta’lim maktabi № ${number}`,
        specialty: grade,
        startYear,
        endYear
      };
    }

    const qualification = item.querySelector("[data-education-type]").value;
    const institution = item.querySelector("[data-edu-institution]").value.trim();
    const specialty = item.querySelector("[data-edu-specialty]").value.trim();

    if (!qualification || !institution || !specialty) {
      educationError = "Muassasa turi, nomi va yönalişini töldiring.";
      return null;
    }

    return {
      qualification,
      institution,
      specialty,
      startYear,
      endYear
    };
  }).filter(Boolean);

if (educationError) {
  $("candidateMessage").textContent = educationError;
  return;
}

// Mehnat faoliyatini alohida bloklardan yiğiş
let experienceError = "";

const exp = [...experienceList.querySelectorAll("[data-experience-item]")]
  .map(item => {
    const startYear = item.querySelector("[data-start-year]").value;
    const endYear = item.querySelector("[data-end-year]").value;
    const isCurrent = item.querySelector("[data-current]").checked;
    const employer = item.querySelector("[data-employer]").value.trim();
    const position = item.querySelector("[data-position]").value.trim();

    // Butunlay böş blokni e'tiborsiz qoldiramiz
    if (!startYear && !endYear && !employer && !position) return null;

    if (!startYear || !employer || !position) {
      experienceError = "Iş joyi uchun boşlaniş yili, taşkilot va lavozimni kiriting.";
      return null;
    }

    if (!isCurrent && !endYear) {
      experienceError = "Iş tugagan yilni tanlang yoki hozirgaça işlayotganingizni belgilang.";
      return null;
    }

    if (!isCurrent && Number(endYear) < Number(startYear)) {
      experienceError = "Iş tugagan yili boşlaniş yilidan oldin bölişi mumkin emas.";
      return null;
    }

    return {
      employer,
      position,
      country: "",
      startDate: `${startYear}-01-01`,
      endDate: isCurrent ? "" : `${endYear}-12-31`,
      isCurrent,
      responsibilities: "",
      businessSector: ""
    };
  })
    .filter(Boolean);

if (experienceError) {
  $("candidateMessage").textContent = experienceError;
  return;
}

const languages = lines(f.get("languagesText")).map(line=>{const a=line.split(" — ");const levels=(a[1]||"").match(/A1|A2|B1|B2|C1|C2/gi)||[];return {languageName:a[0],isNative:/ona tili/i.test(a[1]||""),listeningLevel:levels[0]||"",readingLevel:levels[1]||levels[0]||"",interactionLevel:levels[2]||levels[0]||"",productionLevel:levels[3]||levels[0]||"",writingLevel:levels[4]||levels[0]||""}});let photoData=null;const file=$("candidatePhoto").files[0];if(file){if(file.size>2*1024*1024){$("candidateMessage").textContent="Rasm 2 MB dan kiçik bölişi kerak.";return}photoData=await new Promise((resolve,reject)=>{const r=new FileReader();r.onload=()=>resolve(r.result);r.onerror=reject;r.readAsDataURL(file)})}const payload={cvLanguage:f.get("cvLanguage"),birthDate,birthPlace:f.get("birthPlace"),nationality:f.get("nationality"),partyMember:f.get("partyMember")==="yes",partyName:f.get("partyName"),citizenship:f.get("citizenship"),address:f.get("address"),desiredPosition:f.get("desiredPosition"),desiredCountry:f.get("desiredCountry"),educationLevel:f.get("educationLevel"),educationInstitution:f.get("educationInstitution"),schoolYears:f.get("schoolYears"),specialty:f.get("specialty"),academicDegree:f.get("academicDegree"),education:edu,experience:exp,languages,professionalSkills:f.get("professionalSkills"),computerSkills:f.get("computerSkills"),communicationSkills:f.get("communicationSkills"),awards:f.get("awards"),additionalInformation:f.get("additionalInformation"),photoData};try {
  await api("/api/candidate/me", {
    method: "PUT",
    body: JSON.stringify(payload)
  });

  $("candidateMessage").textContent =
    "Anketa muvaffaqiyatli saqlandi!";

  $("candidateMessage").style.color = "green";

} catch (err) {
  $("candidateMessage").textContent = err.message;
  $("candidateMessage").style.color = "red";
}}
}}catch(e){box.innerHTML=`<p class="sub">Kabinet ma’lumotlarini yuklab bölmadi: ${escapeHtml(e.message)}. Server va bazani tekşiring.</p>`}}
function openModal(title,body){$("modalTitle").textContent=title;$("modalBody").innerHTML=body;$("modal").classList.add("open")}
function closeModal(){$("modal").classList.remove("open")}
function authForm(kind){const register=kind==="register";openModal(register?t("register"):t("login"),`<form id="authForm">${register?`<label>Ism / Full name / ФИО<input name="fullName" required minlength="2"></label>`:""}<label>Email yoki telefon<input name="login" ${register?"":"required"} placeholder="email@example.com yoki +998..." required></label>${register?`<label>Parol<input name="password" type="password" minlength="8" required></label><label>Rol<select name="role"><option value="jobseeker">Iş izlovçi</option><option value="employer">Iş beruvçi</option></select></label>`:`<label>Parol<input name="password" type="password" required></label>`}<button class="btn primary" type="submit">${register?t("register"):t("login")}</button><p id="formMessage" class="sub"></p></form>`);$("authForm").onsubmit=async e=>{e.preventDefault();const f=new FormData(e.target);const payload=register?{fullName:f.get("fullName"),email:String(f.get("login")).includes("@")?f.get("login"):null,phone:String(f.get("login")).includes("@")?null:f.get("login"),password:f.get("password"),role:f.get("role"),preferredLanguage:lang}:{login:f.get("login"),password:f.get("password")};try{const r=await fetch("/api/auth/"+(register?"register":"login"),{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(payload)});const d=await r.json();if(!r.ok)throw Error(d.message||d.error||"Request failed");localStorage.setItem("imkonjobs_token",d.token);localStorage.setItem("imkonjobs_user",JSON.stringify(d.user));$("formMessage").textContent="Muvaffaqiyatli!";closeModal();syncSession();showDashboard()}catch(err){$("formMessage").textContent=err.message==="Failed to fetch"?"Server bilan aloqa yöq. Backendni işga tuşiring.":err.message}}}
async function loadJobs(){
 try{const params=new URLSearchParams();if(market!=="all")params.set("market",market);if($("q").value)params.set("q",$("q").value);if($("country").value)params.set("country",$("country").value);if($("category").value)params.set("category",$("category").value);const r=await fetch("/api/jobs?"+params);if(!r.ok)return;const d=await r.json();if(d.data?.length){jobs=d.data.map(j=>({id:j.id,title:j.title,company:j.company_name,country:j.country,market:j.market,salary:j.salary_min&&j.salary_max?`${j.salary_min}–${j.salary_max} ${j.salary_currency}`:"Kelişiladi",emoji:"💼",cat:j.category,conditions:j.city||j.employment_type}));render()}}catch{}
}
$("lang").addEventListener("change",e=>{
 lang=["uz","ru","en"].includes(e.target.value)?e.target.value:"uz";
 localStorage.setItem("imkonjobs_lang",lang);
 applyLanguage();
});
$("displayCurrency").addEventListener("change",render);
$("loginBtn").onclick=()=>authForm("login");$("registerBtn").onclick=()=>authForm("register");$("dashboardBtn").onclick=showDashboard;syncSession();
$("close").onclick=closeModal;$("modal").addEventListener("click",e=>{if(e.target===$("modal"))closeModal()});
$("postBtn").onclick=()=>openModal(t("post"),`<p class="sub">Vakansiya joylashtiriş uchun iş beruvchi sifatida röyxatdan öting va kompaniya profilingizni yarating. Keyin vakansiya moderator tasdiğiga yuboriladi.</p><button class="btn primary" id="goRegister">Iş beruvçi sifatida röyxatdan ötiş</button>`);
$("modalBody").addEventListener("click",e=>{if(e.target.id==="goRegister")authForm("register")});
$("abroadBtn").onclick=()=>setMarket("abroad");
document.querySelectorAll(".markets button").forEach(b=>b.onclick=()=>setMarket(b.dataset.market));
$("searchBtn").onclick=()=>{render();loadJobs()};
["q","country","category"].forEach(id=>$(id).addEventListener("input",()=>{render();loadJobs()}));
$("quick").addEventListener("click",e=>{const b=e.target.closest("[data-cat]");if(b){$("category").value=b.dataset.cat;$("lang").value=lang;applyLanguage();loadJobs();loadFxRates();$("jobs").scrollIntoView({behavior:"smooth"})}});
$("joblist").addEventListener("click",async e=>{const b=e.target.closest("[data-apply]");if(!b)return;const token=localStorage.getItem("imkonjobs_token");if(!token){authForm("login");return}const job=jobs.find(x=>String(x.id)===b.dataset.apply);if(!job||job.id==="demo"){openModal(t("apply"),"<p class='sub'>Ariza yuboriş uçun haqiqiy vakansiyani tanlang.</p>");return}const required=job.market==="abroad"?"europass-en":"uz-latn";const label=required==="europass-en"?"Europass CV":"özbekça ma’lumotnoma";openModal(t("apply"),"<p class='sub'>Vakansiya uçun mos CV yuklanmoqda...</p>");try{const d=await api("/api/candidate/cvs");const matches=(d.cvs||[]).filter(cv=>cv.cv_type===required);if(!matches.length){$("modalBody").innerHTML=`<p class="sub">Uşbu vakansiya uçun <b>${label}</b> kerak. Hozirça mos CVingiz yöq.</p><p class="sub">Nomzod kabinetiga kirib profil ma’lumotlaringizdan ${label} yarating yoki eski CVingizni mos şablonga ötkazing.</p><button class="btn primary" id="goCvDashboard">Nomzod kabinetiga ötiş</button>`;$("goCvDashboard").onclick=showDashboard;return}$("modalBody").innerHTML=`<p>Tanlangan vakansiya: <b>${escapeHtml(job.title)}</b></p><p class="sub">Tizim talab qiladigan şakl: <b>${label}</b>. Arizaga aynan şu CV biriktiriladi.</p><label>Yuboriladigan CV<select id="applyCvSelect">${matches.map(cv=>`<option value="${cv.id}">${escapeHtml(cv.title)} · ${new Date(cv.updated_at).toLocaleDateString()}</option>`).join("")}</select></label><label>Qöşimça xat (ixtiyoriy)<textarea id="applyCoverLetter" rows="3"></textarea></label><button class="btn primary" id="confirmApply">CV bilan ariza yuboriş</button><p id="applyMessage" class="sub"></p>`;$("confirmApply").onclick=async()=>{const btn=$("confirmApply");btn.disabled=true;try{await api("/api/applications",{method:"POST",body:JSON.stringify({jobId:job.id,cvId:$("applyCvSelect").value,coverLetter:$("applyCoverLetter").value})});$("applyMessage").textContent="Ariza va CV muvaffaqiyatli yuborildi.";}catch(err){$("applyMessage").textContent=err.message;btn.disabled=false;}};}catch(err){$("modalBody").innerHTML=`<p class="sub">CV röyxatini yuklab bölmadi: ${escapeHtml(err.message)}</p>`}});
$("lang").value=lang;applyLanguage();loadJobs();loadFxRates();
