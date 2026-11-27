/**
 * services.mahmodsalah.workers.dev
 * صفحة خدمات محمود صلاح + استقبال طلبات المشاريع.
 * Cloudflare Worker (module syntax), KV للتخزين، مفيش D1 ولا Durable Objects
 * عشان مناكلش من الحصة اليومية.
 */

const BRAND = {
  name: "محمود صلاح",
  tagline: "مهندس برمجيات · المنصورة، مصر",
  site: "https://services.mahmodsalah.workers.dev",
  email: "mahmodsalah.2026@gmail.com",
  github: "https://github.com/engMahmoudSalah",
  linkedin: "https://linkedin.com/in/mahmod-salah/",
  portfolio: "https://md.mahmodsalah.workers.dev/",
};

const BUDGETS = [
  "أقل من 5 آلاف ج.م",
  "من 5 لـ 15 ألف ج.م",
  "من 15 لـ 40 ألف ج.م",
  "أكتر من 40 ألف ج.م",
  "لسه مش محدد",
];

const CSS = `
:root{
  --paper:#FBF6EC;
  --paper-deep:#F3E8D4;
  --paper-soft:#FFFDF7;
  --ink:#1F1A14;
  --ink-2:#6C6153;
  --line:#E3D6BE;
  --orange:#DC5A2B;
  --teal:#1B7C6D;
  --gold:#E5B13F;
  --rose:#F2C3B0;
  --r-lg:30px;
  --r-md:18px;
  --shadow:0 24px 48px -34px rgba(31,26,20,.6);
  --font-display:"Baloo Bhaijaan 2","Segoe UI",system-ui,sans-serif;
  --font-body:"IBM Plex Sans Arabic","Segoe UI",system-ui,sans-serif;
}
*{box-sizing:border-box}
html{scroll-behavior:smooth}
body{
  margin:0;
  background:var(--paper);
  color:var(--ink);
  font-family:var(--font-body);
  font-size:17px;
  line-height:1.75;
  -webkit-font-smoothing:antialiased;
  overflow-x:hidden;
}
body::after{
  content:"";
  position:fixed;inset:0;z-index:60;pointer-events:none;opacity:.28;
  background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='3'/%3E%3C/filter%3E%3Crect width='180' height='180' filter='url(%23n)' opacity='.32'/%3E%3C/svg%3E");
  mix-blend-mode:multiply;
}
a{color:inherit;text-decoration:none}
h1,h2,h3,h4{font-family:var(--font-display);font-weight:700;line-height:1.2;margin:0;letter-spacing:-.4px}
p{margin:0}
img,svg{display:block;max-width:100%}
::selection{background:var(--gold);color:var(--ink)}
.wrap{width:min(1120px,100%);margin-inline:auto;padding-inline:clamp(18px,5vw,44px)}
.eyebrow{
  display:inline-flex;align-items:center;gap:9px;
  font-size:14px;font-weight:500;color:var(--ink-2);
  letter-spacing:.2px;
}
.eyebrow i{width:8px;height:8px;border-radius:50%;background:var(--teal);box-shadow:0 0 0 4px rgba(27,124,109,.14)}
.btn{
  display:inline-flex;align-items:center;justify-content:center;gap:10px;
  font-family:var(--font-body);font-size:16px;font-weight:600;
  padding:14px 26px;border-radius:999px;border:2px solid var(--ink);
  background:var(--ink);color:var(--paper);cursor:pointer;
  transition:transform .18s ease, box-shadow .18s ease, background .18s ease;
}
.btn:hover{transform:translateY(-2px);box-shadow:0 14px 24px -16px rgba(31,26,20,.9)}
.btn:active{transform:translateY(0)}
.btn.ghost{background:transparent;color:var(--ink)}
.btn.ghost:hover{background:rgba(31,26,20,.05)}
.btn svg{width:18px;height:18px}
.underline{position:relative;white-space:nowrap}
.underline svg{position:absolute;inset-inline:-4px;bottom:-.22em;width:calc(100% + 8px);height:.42em;overflow:visible}
.underline path{stroke:var(--orange);stroke-width:7;fill:none;stroke-linecap:round;stroke-dasharray:300;stroke-dashoffset:300;animation:draw 1.1s .5s ease forwards}
@keyframes draw{to{stroke-dashoffset:0}}

/* ---------- top bar: عادي، بيتحرك مع الصفحة، مش ثابت ---------- */
.top{padding:22px 0 6px}
.top .row{display:flex;align-items:center;justify-content:space-between;gap:16px}
.logo{display:flex;align-items:center;gap:11px;font-family:var(--font-display);font-weight:700;font-size:19px}
.logo .mark{
  width:40px;height:40px;border-radius:13px;background:var(--ink);color:var(--paper);
  display:grid;place-items:center;font-size:21px;line-height:1;padding-bottom:3px;
  transform:rotate(-4deg);
}
.nav{display:flex;align-items:center;gap:26px;font-size:15px;color:var(--ink-2)}
.nav a:hover{color:var(--ink)}
.nav .btn{padding:11px 20px;font-size:15px}
@media(max-width:860px){.nav a:not(.btn){display:none}.nav{gap:0}}

/* ---------- hero ---------- */
.hero{padding:clamp(30px,6vw,64px) 0 clamp(46px,7vw,80px)}
.hero .grid{display:grid;grid-template-columns:1.08fr .92fr;gap:clamp(20px,4vw,50px);align-items:center}
.hero h1{font-size:clamp(1.85rem,4.1vw,3rem);margin:16px 0 0;line-height:1.3}
.hero .lead{margin-top:22px;font-size:clamp(16px,1.7vw,18.5px);color:var(--ink-2);max-width:34em}
.hero .cta{display:flex;flex-wrap:wrap;gap:12px;margin-top:30px}
.hero .facts{display:flex;flex-wrap:wrap;gap:10px 22px;margin-top:34px;font-size:14px;color:var(--ink-2)}
.hero .facts span{display:inline-flex;align-items:center;gap:8px}
.hero .facts svg{width:16px;height:16px;color:var(--teal)}
.art{position:relative;justify-self:center;width:min(440px,100%)}
.art svg{width:100%;height:auto;animation:float 7s ease-in-out infinite}
@keyframes float{0%,100%{transform:translateY(0)}50%{transform:translateY(-12px)}}
.sticker{
  position:absolute;top:2%;inset-inline-start:-4%;
  background:var(--paper-soft);border:2px solid var(--ink);border-radius:999px;
  padding:7px 15px;font-size:13px;font-weight:600;transform:rotate(-7deg);
  box-shadow:4px 5px 0 rgba(31,26,20,.9);
}
.sticker b{color:var(--teal)}
@media(max-width:860px){
  .hero .grid{grid-template-columns:1fr}
  .art{order:-1;width:min(330px,88%);margin-bottom:6px}
  .sticker{inset-inline-start:auto;inset-inline-end:-2%;top:0}
}

/* ---------- شريط الأدوات ---------- */
.stack{border-block:1.5px solid var(--line);padding:16px 0}
.stack .row{display:flex;flex-wrap:wrap;align-items:center;gap:8px 20px;font-size:14px;color:var(--ink-2)}
.stack b{font-weight:600;color:var(--ink)}

/* ---------- أقسام ---------- */
section{padding:clamp(52px,8vw,96px) 0}
.head{max-width:36em}
.head h2{font-size:clamp(1.7rem,3.6vw,2.6rem);margin-top:14px}
.head p{margin-top:16px;color:var(--ink-2)}

.svc{margin-top:clamp(30px,5vw,54px);border-top:1.5px solid var(--line)}
.svc article{
  display:grid;grid-template-columns:74px 56px 1fr;gap:clamp(10px,3vw,26px);
  align-items:start;padding:clamp(22px,3.4vw,34px) 0;border-bottom:1.5px solid var(--line);
  transition:background .2s ease, padding .2s ease;
}
.svc article:hover{background:rgba(243,232,212,.55)}
.svc .num{font-family:var(--font-display);font-size:clamp(28px,4vw,40px);color:#C9B99B;line-height:1;padding-top:4px}
.svc .ico{
  width:56px;height:56px;border-radius:17px;display:grid;place-items:center;
  background:var(--paper-soft);border:1.5px solid var(--line);
}
.svc .ico svg{width:26px;height:26px}
.svc h3{font-size:clamp(1.15rem,2.2vw,1.4rem)}
.svc p{color:var(--ink-2);margin-top:9px;font-size:16px;max-width:46em}
.svc .tags{margin-top:12px;display:flex;flex-wrap:wrap;gap:8px}
.svc .tags span{font-size:12.5px;color:var(--ink-2);border:1px solid var(--line);border-radius:999px;padding:3px 11px;background:var(--paper-soft)}
@media(max-width:640px){
  .svc article{grid-template-columns:44px 1fr;grid-template-areas:"num ico" "txt txt"}
  .svc .num{grid-area:num}
  .svc .ico{grid-area:ico;width:46px;height:46px;border-radius:14px}
  .svc .txt{grid-area:txt}
}

/* ---------- طريقة الشغل ---------- */
.how{background:var(--paper-deep);border-block:1.5px solid var(--line)}
.steps{margin-top:clamp(28px,4vw,44px);display:grid;grid-template-columns:repeat(4,1fr);gap:clamp(16px,2.6vw,28px)}
.step{position:relative;padding-top:20px}
.step::before{content:"";position:absolute;top:0;inset-inline:0;height:3px;border-radius:3px;background:var(--ink);opacity:.14}
.step b{font-family:var(--font-display);font-size:19px;display:block;margin-bottom:8px}
.step p{font-size:15px;color:var(--ink-2)}
.step .k{font-family:var(--font-display);color:var(--orange);font-size:14px;letter-spacing:.5px}
@media(max-width:840px){.steps{grid-template-columns:1fr 1fr}}
@media(max-width:520px){.steps{grid-template-columns:1fr}}

/* ---------- الفورم ---------- */
.request .panel{
  background:var(--paper-soft);border:2px solid var(--ink);border-radius:var(--r-lg);
  padding:clamp(22px,4.5vw,46px);box-shadow:10px 12px 0 rgba(31,26,20,.9);
  position:relative;overflow:hidden;
}
.request .panel::before{
  content:"";position:absolute;top:-70px;inset-inline-end:-60px;width:190px;height:190px;border-radius:50%;
  background:rgba(229,177,63,.22);
}
.request .grid{display:grid;grid-template-columns:.85fr 1.15fr;gap:clamp(24px,4vw,48px);align-items:start}
.request h2{font-size:clamp(1.6rem,3.4vw,2.3rem)}
.request .note{color:var(--ink-2);margin-top:14px;font-size:16px}
.request .trust{margin-top:26px;display:grid;gap:12px;font-size:14.5px;color:var(--ink-2)}
.request .trust div{display:flex;gap:10px;align-items:flex-start}
.request .trust svg{width:18px;height:18px;flex:none;margin-top:4px;color:var(--teal)}
.field{margin-bottom:20px}
.field label{display:block;font-size:14.5px;font-weight:600;margin-bottom:7px}
.field .hint{font-weight:400;color:var(--ink-2);font-size:13px}
.field input[type=text],.field input[type=email],.field input[type=tel],.field input[type=password],.field textarea{
  width:100%;font-family:var(--font-body);font-size:16px;color:var(--ink);
  background:transparent;border:0;border-bottom:1.6px solid var(--line);
  padding:9px 2px;border-radius:0;transition:border-color .18s ease;
}
.field textarea{resize:vertical;min-height:104px;line-height:1.7}
.field input:focus,.field textarea:focus{outline:none;border-color:var(--ink)}
.field input::placeholder,.field textarea::placeholder{color:#A99C88}
.chips{display:flex;flex-wrap:wrap;gap:9px}
.chip{
  font-family:var(--font-body);font-size:14px;padding:9px 15px;border-radius:999px;
  border:1.6px solid var(--line);background:transparent;color:var(--ink);cursor:pointer;
  transition:.16s ease;
}
.chip:hover{border-color:var(--ink)}
.chip[aria-pressed=true]{background:var(--ink);color:var(--paper);border-color:var(--ink)}
.hp{position:absolute;inset-inline-start:-9999px;width:1px;height:1px;overflow:hidden}
.form-foot{display:flex;flex-wrap:wrap;align-items:center;gap:14px;margin-top:6px}
.form-foot small{color:var(--ink-2);font-size:13px}
.msg{margin-top:16px;font-size:15px;display:none}
.msg.show{display:block}
.msg.ok{color:var(--teal);font-weight:600}
.msg.err{color:#B4341C;font-weight:600}
@media(max-width:900px){.request .grid{grid-template-columns:1fr}}

/* ---------- أسئلة ---------- */
.faq details{border-bottom:1.5px solid var(--line);padding:18px 0}
.faq summary{cursor:pointer;font-family:var(--font-display);font-size:1.06rem;list-style:none;display:flex;justify-content:space-between;gap:16px;align-items:center}
.faq summary::-webkit-details-marker{display:none}
.faq summary::after{content:"+";font-family:var(--font-display);font-size:24px;color:var(--orange);transition:transform .2s ease}
.faq details[open] summary::after{transform:rotate(45deg)}
.faq p{margin-top:12px;color:var(--ink-2);font-size:15.5px}

/* ---------- footer ---------- */
footer{border-top:1.5px solid var(--line);padding:clamp(36px,5vw,56px) 0 30px;font-size:15px;color:var(--ink-2)}
footer .grid{display:flex;flex-wrap:wrap;justify-content:space-between;gap:26px}
footer .links{display:flex;flex-wrap:wrap;gap:8px 22px}
footer .links a{border-bottom:1px solid transparent;padding-bottom:2px}
footer .links a:hover{border-color:var(--ink);color:var(--ink)}
footer .by{display:flex;flex-direction:column;gap:6px;align-items:flex-start}
footer .fine{margin-top:34px;padding-top:20px;border-top:1px dashed var(--line);display:flex;flex-wrap:wrap;gap:8px 18px;justify-content:space-between;font-size:13px}

/* ---------- projects page ---------- */
.page-head{padding:clamp(36px,6vw,72px) 0 10px}
.page-head h1{font-size:clamp(1.9rem,5vw,3.2rem);margin-top:16px}
.page-head p{margin-top:16px;color:var(--ink-2);max-width:40em}
.plist{margin-top:clamp(26px,4vw,44px);display:grid;grid-template-columns:1fr 1fr;gap:0 40px}
.plist a{display:grid;grid-template-columns:1fr auto;gap:4px 14px;align-items:baseline;padding:18px 0;border-bottom:1.5px solid var(--line)}
.plist a:hover .nm{color:var(--orange)}
.plist .nm{font-family:var(--font-display);font-size:1.1rem;transition:color .16s ease}
.plist .ds{grid-column:1/-1;font-size:14px;color:var(--ink-2)}
.plist .ar{font-size:18px;color:#B9A98B}
@media(max-width:720px){.plist{grid-template-columns:1fr}}

/* ---------- admin ---------- */
.admin{background:var(--paper);min-height:100vh}
.admin .bar{display:flex;flex-wrap:wrap;gap:14px;justify-content:space-between;align-items:center;padding:20px 0}
.admin .stats{display:flex;gap:26px;font-size:14px;color:var(--ink-2)}
.admin .stats b{display:block;font-family:var(--font-display);font-size:22px;color:var(--ink)}
.req{border:1.5px solid var(--line);border-radius:var(--r-md);background:var(--paper-soft);padding:18px 20px;margin-bottom:14px}
.req.new{border-color:var(--orange);box-shadow:0 0 0 3px rgba(220,90,43,.1)}
.req .r-top{display:flex;flex-wrap:wrap;gap:8px 16px;align-items:baseline;justify-content:space-between}
.req .who{font-family:var(--font-display);font-size:1.08rem}
.req .meta{font-size:13px;color:var(--ink-2)}
.req .body{margin-top:10px;font-size:15px;white-space:pre-wrap;line-height:1.7}
.req .acts{display:flex;flex-wrap:wrap;gap:8px;margin-top:14px}
.req .acts button{font-family:var(--font-body);font-size:13px;padding:7px 14px;border-radius:999px;border:1.5px solid var(--line);background:transparent;cursor:pointer}
.req .acts button:hover{border-color:var(--ink)}
.req .acts button.danger{color:#B4341C;border-color:#E9C3B8}
.req .contact{font-size:14px;background:var(--paper-deep);border-radius:9px;padding:3px 10px;display:inline-block;direction:ltr;unicode-bidi:embed;margin-top:8px}
.empty{text-align:center;padding:60px 20px;color:var(--ink-2);border:1.5px dashed var(--line);border-radius:var(--r-md)}
`;

const FONTS = `<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link href="https://fonts.googleapis.com/css2?family=Baloo+Bhaijaan+2:wght@400;500;600;700;800&family=IBM+Plex+Sans+Arabic:wght@300;400;500;600&display=swap" rel="stylesheet">`;

/* ---------- الشخصية الكرتونية (SVG مرسومة بالإيد) ---------- */
const MASCOT = `<svg viewBox="0 0 440 420" role="img" aria-label="رسمة كرتونية لمبرمج شاب قاعد ورا مكتبه بلابتوب وكوباية قهوة">
  <defs>
    <linearGradient id="glow" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#EAF2EC"/><stop offset="1" stop-color="#DCE9E1"/>
    </linearGradient>
  </defs>
  <path d="M220 16c88 0 162 54 162 146 0 96-60 176-162 176S58 258 58 162C58 70 132 16 220 16Z" fill="url(#glow)"/>
  <path d="M220 16c88 0 162 54 162 146 0 96-60 176-162 176S58 258 58 162C58 70 132 16 220 16Z" fill="none" stroke="#1F1A14" stroke-opacity=".13" stroke-width="2" stroke-dasharray="7 9"/>
  <g stroke="#1F1A14" stroke-width="4" stroke-linejoin="round">
    <path d="M120 96l6 15 15 6-15 6-6 15-6-15-15-6 15-6Z" fill="#E5B13F"/>
    <path d="M318 78l4 11 11 4-11 4-4 11-4-11-11-4 11-4Z" fill="#DC5A2B"/>
    <path d="M86 206l3 8 8 3-8 3-3 8-3-8-8-3 8-3Z" fill="#1B7C6D"/>
  </g>
  <!-- الجسم ورا المكتب -->
  <path d="M142 344c-9-64 19-118 78-118s87 54 78 118Z" fill="#DC5A2B" stroke="#1F1A14" stroke-width="7" stroke-linejoin="round"/>
  <path d="M190 234c10 22 50 22 60 0" fill="none" stroke="#1F1A14" stroke-width="6" stroke-linecap="round"/>
  <path d="M203 200h34v28c0 9-34 9-34 0Z" fill="#F2C6A0" stroke="#1F1A14" stroke-width="6"/>
  <!-- الراس -->
  <g>
    <circle cx="160" cy="150" r="11" fill="#F8D5B4" stroke="#1F1A14" stroke-width="6"/>
    <circle cx="280" cy="150" r="11" fill="#F8D5B4" stroke="#1F1A14" stroke-width="6"/>
    <ellipse cx="220" cy="146" rx="62" ry="64" fill="#F8D5B4" stroke="#1F1A14" stroke-width="7"/>
    <path d="M158 130c4-56 120-60 124 2-14-24-34-32-62-32s-48 8-62 30Z" fill="#2A2119" stroke="#1F1A14" stroke-width="6" stroke-linejoin="round"/>
    <path d="M258 96c12 2 20 8 24 18" fill="none" stroke="#2A2119" stroke-width="6" stroke-linecap="round"/>
    <ellipse cx="181" cy="170" rx="12" ry="8" fill="#EFA88C" opacity=".55"/>
    <ellipse cx="259" cy="170" rx="12" ry="8" fill="#EFA88C" opacity=".55"/>
    <ellipse cx="197" cy="150" rx="6.5" ry="7.5" fill="#1F1A14"/>
    <ellipse cx="243" cy="150" rx="6.5" ry="7.5" fill="#1F1A14"/>
    <circle cx="199" cy="147" r="2" fill="#FFFDF7"/>
    <circle cx="245" cy="147" r="2" fill="#FFFDF7"/>
    <path d="M185 128q13-9 26-3" fill="none" stroke="#1F1A14" stroke-width="5" stroke-linecap="round"/>
    <path d="M229 125q13-6 26 3" fill="none" stroke="#1F1A14" stroke-width="5" stroke-linecap="round"/>
    <path d="M204 172q16 15 32 0" fill="none" stroke="#1F1A14" stroke-width="6" stroke-linecap="round"/>
  </g>
  <!-- المكتب -->
  <g>
    <rect x="46" y="332" width="348" height="18" rx="9" fill="#D89A6A" stroke="#1F1A14" stroke-width="6"/>
    <rect x="82" y="350" width="14" height="44" rx="6" fill="#B87B4E" stroke="#1F1A14" stroke-width="5"/>
    <rect x="344" y="350" width="14" height="44" rx="6" fill="#B87B4E" stroke="#1F1A14" stroke-width="5"/>
  </g>
  <!-- اللابتوب -->
  <g>
    <rect x="168" y="248" width="116" height="76" rx="10" fill="#FFFDF7" stroke="#1F1A14" stroke-width="7"/>
    <path d="M182 268h58" stroke="#1B7C6D" stroke-width="7" stroke-linecap="round"/>
    <path d="M182 284h80" stroke="#DC5A2B" stroke-width="7" stroke-linecap="round"/>
    <path d="M182 300h44" stroke="#E5B13F" stroke-width="7" stroke-linecap="round"/>
    <rect x="156" y="320" width="140" height="12" rx="6" fill="#2A2119" stroke="#1F1A14" stroke-width="5"/>
  </g>
  <!-- إيدين على الكيبورد -->
  <g stroke="#1F1A14" stroke-width="6">
    <ellipse cx="176" cy="318" rx="12" ry="9" fill="#F8D5B4"/>
    <ellipse cx="264" cy="318" rx="12" ry="9" fill="#F8D5B4"/>
  </g>
  <!-- القهوة -->
  <g stroke="#1F1A14" stroke-width="5" stroke-linejoin="round">
    <path d="M330 300h32v24a8 8 0 0 1-8 8h-16a8 8 0 0 1-8-8Z" fill="#FFFDF7"/>
    <path d="M362 306c13 2 13 16 0 16" fill="none"/>
    <path d="M338 290c-4-6 4-8 0-14M350 288c-4-6 4-8 0-14" fill="none" stroke-linecap="round" stroke-opacity=".45"/>
  </g>
  <!-- الزرعة -->
  <g stroke="#1F1A14" stroke-width="5" stroke-linejoin="round">
    <path d="M72 306h36l-6 26H78Z" fill="#C97A4A"/>
    <path d="M90 306c-2-16-14-22-24-22 0 12 8 22 24 22Z" fill="#1B7C6D"/>
    <path d="M90 306c2-16 14-22 24-22 0 12-8 22-24 22Z" fill="#2A9C88"/>
  </g>
  <!-- كام كتاب -->
  <g stroke="#1F1A14" stroke-width="5" stroke-linejoin="round">
    <rect x="270" y="318" width="46" height="14" rx="4" fill="#E5B13F"/>
    <rect x="276" y="306" width="38" height="12" rx="4" fill="#1B7C6D"/>
  </g>
</svg>`;

/* ---------- أيقونات خطية (مرسومة، مفيش إيموجي) ---------- */
const ICONS = {
  web: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="2.5" y="4" width="19" height="16" rx="2.6"/><path d="M2.5 9h19"/><circle cx="6" cy="6.6" r=".7" fill="currentColor"/><circle cx="8.6" cy="6.6" r=".7" fill="currentColor"/><path d="M7 13.5h6M7 16.5h9"/></svg>`,
  saas: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3 3 7.5l9 4.5 9-4.5L12 3Z"/><path d="M3 12.2 12 16.7l9-4.5"/><path d="M3 16.7 12 21.2l9-4.5"/></svg>`,
  ai: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="6" y="7" width="12" height="11" rx="3.2"/><path d="M12 3v3"/><circle cx="9.6" cy="12" r=".9" fill="currentColor"/><circle cx="14.4" cy="12" r=".9" fill="currentColor"/><path d="M9.8 15.2h4.4"/><path d="M3 11v3M21 11v3"/></svg>`,
  phone: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="6.5" y="2.5" width="11" height="19" rx="3"/><path d="M10.6 18.4h2.8"/></svg>`,
  data: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><ellipse cx="12" cy="6" rx="7.5" ry="3"/><path d="M4.5 6v6c0 1.7 3.4 3 7.5 3s7.5-1.3 7.5-3V6"/><path d="M4.5 12v6c0 1.7 3.4 3 7.5 3s7.5-1.3 7.5-3v-6"/></svg>`,
  check: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M4.5 12.5l5 5 10-11"/></svg>`,
  arrow: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12H5"/><path d="M11 6l-6 6 6 6"/></svg>`,
  clock: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="8.6"/><path d="M12 7.5V12l3 2"/></svg>`,
  shield: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3 5 6v6c0 4.4 3 7.6 7 9 4-1.4 7-4.6 7-9V6l-7-3Z"/><path d="M9 12l2.2 2.2L15.5 10"/></svg>`,
  chat: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M4 6.5A2.5 2.5 0 0 1 6.5 4h11A2.5 2.5 0 0 1 20 6.5v7A2.5 2.5 0 0 1 17.5 16H10l-5 4v-4H6.5A2.5 2.5 0 0 1 4 13.5Z"/></svg>`,
};

const SQUIGGLE = `<svg viewBox="0 0 240 20" preserveAspectRatio="none" aria-hidden="true"><path d="M4 14c34-10 66 6 100-1 32-6 60 2 132-6"/></svg>`;

const FAVICON = `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Crect width='64' height='64' rx='18' fill='%231F1A14'/%3E%3Ctext x='32' y='45' font-family='Arial' font-size='38' font-weight='700' fill='%23FBF6EC' text-anchor='middle'%3E%D9%85%3C/text%3E%3C/svg%3E`;

function shell({ title, description, body, extraHead = "", noindex = false }) {
  return `<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>${title}</title>
<meta name="description" content="${description}">
<meta name="theme-color" content="#FBF6EC">
<link rel="canonical" href="${BRAND.site}/">
<link rel="icon" href="${FAVICON}">
<meta property="og:type" content="website">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${description}">
<meta property="og:locale" content="ar_EG">
${noindex ? '<meta name="robots" content="noindex,nofollow">' : ""}
${FONTS}
<style>${CSS}</style>
${extraHead}
</head>
<body>
${body}
</body>
</html>`;
}

function homePage() {
  const svc = [
    {
      icon: "web",
      title: "مواقع وتطبيقات ويب",
      desc: "واجهة سريعة ونضيفة، عربي RTL من الأساس، ولوحة تحكم تدير بيها كل حاجة بنفسك من غير ما تحتاج مبرمج لكل تعديل. من صفحة تعريفية بسيطة لحد منصة كاملة بحسابات وصلاحيات ودفع.",
      tags: ["React / Next.js", "لوحة تحكم", "دفع أونلاين", "SEO"],
    },
    {
      icon: "saas",
      title: "SaaS ومنتجات باشتراكات",
      desc: "بتحوّل فكرة لمنتج بيجيب فلوس: تسجيل، خطط، اشتراكات، فواتير، وداشبورد للعميل. ببدأ معاك بـ MVP صغير بيشتغل بجد، وبسيب لك أساس تقدر توسّع عليه لما يجيلك عملاء.",
      tags: ["MVP", "اشتراكات", "تعدد مستأجرين", "تقارير"],
    },
    {
      icon: "ai",
      title: "أتمتة ووكلاء ذكاء اصطناعي",
      desc: "بوت بيرد على بياناتك انت، أو وورك فلو بيشتغل لوحده ويوفّر عليك ساعات كل يوم: يقرأ، يلخّص، يرد، ويبعت. مربوط بالأدوات اللي بتستخدمها فعلاً مش ديمو على يوتيوب.",
      tags: ["ChatGPT / Claude", "RAG", "Webhooks", "تكامل APIs"],
    },
    {
      icon: "phone",
      title: "مواقع موبايل-فيرست",
      desc: "أغلب زوارك بيتصفحوا من تليفون، فببدأ من هناك: تفتح في أقل من ثانية، متظبطة من 320 بكسل، والزرار مش بيتخبى تحت صباعك. وبعدين بتتظبط على الشاشة الكبيرة.",
      tags: ["PWA", "سرعة", "Accessibility", "Responsive"],
    },
    {
      icon: "data",
      title: "بيانات وسكرابينج",
      desc: "بجمع البيانات اللي محتاجها من الويب أو من أنظمة قديمة، أنضّفها، وأحوّلها لداشبورد أرقام تقدر تاخد بيها قرار. مش شيت إكسيل فيه 40 عمود ومحدش بيفهم منه حاجة.",
      tags: ["Scraping", "تنظيف بيانات", "داشبورد", "جدولة"],
    },
  ];

  const svcHtml = svc
    .map(
      (s, i) => `<article>
      <div class="num">0${i + 1}</div>
      <div class="ico">${ICONS[s.icon]}</div>
      <div class="txt">
        <h3>${s.title}</h3>
        <p>${s.desc}</p>
        <div class="tags">${s.tags.map((t) => `<span>${t}</span>`).join("")}</div>
      </div>
    </article>`
    )
    .join("");

  const budgetChips = BUDGETS.map(
    (b) => `<button type="button" class="chip" data-b="${b}" aria-pressed="false">${b}</button>`
  ).join("");

  const body = `
<header class="top">
  <div class="wrap row">
    <a class="logo" href="/"><span class="mark">م</span><span>محمود صلاح<small style="display:block;font-family:var(--font-body);font-size:11.5px;font-weight:400;color:var(--ink-2);letter-spacing:.3px">تطوير مواقع وتطبيقات</small></span></a>
    <nav class="nav">
      <a href="#services">الخدمات</a>
      <a href="#how">طريقة الشغل</a>
      <a href="#faq">أسئلة</a>
      <a class="btn" href="#request">ابعت طلبك ${ICONS.arrow}</a>
    </nav>
  </div>
</header>

<main>
  <section class="hero">
    <div class="wrap grid">
      <div>
        <span class="eyebrow"><i></i>فاضي لمشروعين جداد الشهر ده</span>
        <h1>من فكرة على ورق،<br>لمنتج الناس <span class="underline">بتستخدمه${SQUIGGLE}</span>.</h1>
        <p class="lead">أنا محمود، مهندس برمجيات وببني مواقع وتطبيقات ويب من أول الفكرة لحد ما تنزل للناس. واجهة بتشد، باك-إند بيستحمل الضغط، وكود نضيف تقدر تبني عليه بعدين. وبعد التسليم مش بسيبك في النص.</p>
        <div class="cta">
          <a class="btn" href="#request">ابعتلي فكرتك ${ICONS.arrow}</a>
          <a class="btn ghost" href="${BRAND.portfolio}" target="_blank" rel="noopener">شوف شغلي السابق</a>
        </div>
        <div class="facts">
          <span>${ICONS.check}20+ مشروع مسلّم وشغّال</span>
          <span>${ICONS.check}الكود على جيت هاب باسمك</span>
          <span>${ICONS.check}دعم شهر مجاني بعد التسليم</span>
        </div>
      </div>
      <div class="art">
        <div class="sticker">برد في <b>24 ساعة</b></div>
        ${MASCOT}
      </div>
    </div>
  </section>

  <div class="stack">
    <div class="wrap row">
      <b>بشتغل بـ</b>
      <span>React</span><span>Next.js</span><span>TypeScript</span><span>Node.js</span><span>Python</span><span>Cloudflare Workers</span><span>PostgreSQL</span><span>Tailwind</span>
    </div>
  </div>

  <section id="services">
    <div class="wrap">
      <div class="head">
        <span class="eyebrow"><i></i>الخدمات</span>
        <h2>أي حاجة ليها علاقة بالويب، من أول سطر كود لآخر زرار في لوحة التحكم.</h2>
        <p>بختار الأداة على حسب المشكلة، مش العكس. ولو مشروعك مش محتاج كود أصلاً، هقولك من الأول وأوفّر عليك.</p>
      </div>
      <div class="svc">${svcHtml}</div>
    </div>
  </section>

  <section class="how" id="how">
    <div class="wrap">
      <div class="head">
        <span class="eyebrow"><i></i>طريقة الشغل</span>
        <h2>أربع خطوات، ومفيش مفاجآت في النص.</h2>
        <p>أكتر حاجة بتوجع في المشاريع إن السعر والمدة بيتغيروا وانت ماشي. ده مش هيحصل هنا.</p>
      </div>
      <div class="steps">
        <div class="step"><span class="k">الخطوة 1</span><b>نتكلم</b><p>نص ساعة كلام: المشكلة، مين العميل، وإيه أهم حاجة لازم تشتغل. بفهم قبل ما أكتب أي كود.</p></div>
        <div class="step"><span class="k">الخطوة 2</span><b>خطة وسعر ثابت</b><p>بتبعت لك وثيقة صغيرة فيها الشغل بالتفصيل والمدة والسعر النهائي. توافق قبل أي مليم.</p></div>
        <div class="step"><span class="k">الخطوة 3</span><b>تنفيذ على مراحل</b><p>كل مرحلة بتشوفها شغالة على لينك تجريبي وتقول رأيك فيها. مفيش تسليم مفاجئ في الآخر.</p></div>
        <div class="step"><span class="k">الخطوة 4</span><b>تسليم ودعم</b><p>الكود والمستودع والدومين باسمك، ودعم شهر مجاني بعد التسليم لأي حاجة تطلع.</p></div>
      </div>
    </div>
  </section>

  <section id="request" class="request">
    <div class="wrap">
      <div class="panel">
        <div class="grid">
          <div>
            <span class="eyebrow"><i></i>طلب مشروع</span>
            <h2>قولّي على مشروعك.</h2>
            <p class="note">4 خانات بس. اكتب اللي في دماغك بأي طريقة، مش لازم يكون مرتب ولا بالتفصيل. أنا هسأل الباقي.</p>
            <div class="trust">
              <div>${ICONS.clock}<span>برد عليك خلال 24 ساعة على وسيلة التواصل اللي هتكتبها.</span></div>
              <div>${ICONS.shield}<span>الكلام اللي بينا سري، وتفاصيل مشروعك مش بتظهر لأي حد.</span></div>
              <div>${ICONS.chat}<span>لو مشروعك مش مناسب ليّا، هقولك بصراحة وأرشحلك حد يعمله.</span></div>
            </div>
          </div>
          <div>
            <form id="f" novalidate onsubmit="return false">
              <div class="field">
                <label for="name">اسمك</label>
                <input id="name" name="name" type="text" autocomplete="name" placeholder="محمود، سارة، أو اسم شركتك" required>
              </div>
              <div class="field">
                <label for="contact">تواصل معاك إزاي؟ <span class="hint">(واتساب / إيميل / تليجرام)</span></label>
                <input id="contact" name="contact" type="text" autocomplete="email" placeholder="01xxxxxxxxx أو you@mail.com" required>
              </div>
              <div class="field">
                <label for="project">المشروع بتاعك <span class="hint">(عايز إيه، لمين، وإيه أهم حاجة فيه)</span></label>
                <textarea id="project" name="project" placeholder="مثال: عندي مركز تعليمي وعايز منصة تسجيل للطلاب مع دفع أونلاين، والمهم عندي إن ولي الأمر يقدر يتابع الحضور من الموبايل." required></textarea>
              </div>
              <div class="field">
                <label>الميزانية التقريبية</label>
                <div class="chips" id="chips">${budgetChips}</div>
              </div>
              <div class="hp" aria-hidden="true">
                <label for="site">سيب الخانة دي فاضية</label>
                <input id="site" name="site" type="text" tabindex="-1" autocomplete="off">
              </div>
              <input type="hidden" id="t" name="t" value="0">
              <div class="form-foot">
                <button class="btn" type="submit" id="send">ابعت الطلب ${ICONS.arrow}</button>
                <small>مفيش رسايل تسويق، ومفيش مشاركة لرقمك مع حد.</small>
              </div>
              <p class="msg" id="msg" role="status" aria-live="polite"></p>
            </form>
          </div>
        </div>
      </div>
    </div>
  </section>

  <section id="faq" class="faq">
    <div class="wrap">
      <div class="head">
        <span class="eyebrow"><i></i>أسئلة بتتكرر</span>
        <h2>قبل ما تكلّمني.</h2>
      </div>
      <div style="margin-top:clamp(20px,3vw,34px);max-width:52em">
        <details><summary>المشروع بياخد وقت قد إيه؟</summary><p>صفحة تعريفية أو أداة صغيرة: من 3 أيام لأسبوع. تطبيق كامل بلوحة تحكم ودفع: من 3 لـ 6 أسابيع حسب الحجم. المدة بتتحدد في الخطة قبل ما نبدأ، ومش بتتغير وانت ماشي.</p></details>
        <details><summary>الكود بتاعي ولا بتاعك؟</summary><p>بتاعك بالكامل. المستودع على حسابك على جيت هاب، والدومين والسيرفر باسمك انت، ومش بستخدم في مشروعك أي حاجة مربوطة بحسابي.</p></details>
        <details><summary>بتشتغل مع حد بره مصر؟</summary><p>أيوه، بشتغل أونلاين بالكامل. التواصل على واتساب أو جوجل ميت بتوقيتك، والاجتماعات بتتسجل كتابةً عشان ترجع لها في أي وقت.</p></details>
        <details><summary>الدفع إزاي؟</summary><p>على مراحل: دفعة أولى بسيطة قبل البدء، والباقي عند تسليم المراحل. تحويل بنكي أو محفظة إلكترونية، وبتاخد فاتورة بكل دفعة.</p></details>
        <details><summary>بتضمن إن الشغل هيطلع زي ما اتفقنا؟</summary><p>المراجعة جزء من الشغل، مش خدمة زيادة. بنراجع كل مرحلة مع بعض، ولو حاجة مش زي الخطة بتتصلح من غير أي كلام. ودعم شهر مجاني بعد التسليم.</p></details>
      </div>
    </div>
  </section>
</main>

<footer>
  <div class="wrap">
    <div class="grid">
      <div class="by">
        <a class="logo" href="/"><span class="mark">م</span><span>محمود صلاح</span></a>
        <span style="font-size:14px">مهندس برمجيات · بشتغل من المنصورة مع أي حد في أي مكان.</span>
      </div>
      <div class="links">
        <a href="/by-mahmoud">شغلي السابق</a>
        <a href="${BRAND.portfolio}" target="_blank" rel="noopener">البورتفوليو</a>
        <a href="${BRAND.linkedin}" target="_blank" rel="noopener">لينكد إن</a>
        <a href="${BRAND.github}" target="_blank" rel="noopener">جيت هاب</a>
      </div>
    </div>
    <div class="fine">
      <span>© ${new Date().getFullYear()} محمود صلاح. كل الحقوق محفوظة.</span>
      <span>اتعمل بإيد واحدة، على Cloudflare. مفيش قوالب.</span>
    </div>
  </div>
</footer>

<script>
(function(){
  var form=document.getElementById('f'), msg=document.getElementById('msg'),
      send=document.getElementById('send'), chips=document.getElementById('chips'),
      budget='', sending=false;
  document.getElementById('t').value=String(Date.now());
  chips.addEventListener('click',function(e){
    var b=e.target.closest('.chip'); if(!b) return;
    budget=b.getAttribute('data-b');
    [].forEach.call(chips.querySelectorAll('.chip'),function(c){
      c.setAttribute('aria-pressed', c===b ? 'true':'false');
    });
  });
  function say(text,kind){ msg.textContent=text; msg.className='msg show '+kind; }
  form.addEventListener('submit',async function(e){
    e.preventDefault();
    if(sending) return;
    var el=function(id){ return document.getElementById(id); };
    var data={
      name:el('name').value.trim(),
      contact:el('contact').value.trim(),
      project:el('project').value.trim(),
      budget:budget,
      site:el('site').value,
      t:Number(el('t').value)
    };
    if(data.name.length<2){ return say('اكتب اسمك الأول عشان أعرف أرد عليك.', 'err'); }
    if(data.contact.length<4){ return say('محتاج وسيلة تواصل واحدة على الأقل.', 'err'); }
    if(data.project.length<15){ return say('اكتب سطرين عن المشروع، ولو حتى نقاط سريعة.', 'err'); }
    if(!data.budget){ return say('اختار ميزانية تقريبية، حتى لو لسه مش محدد.', 'err'); }
    sending=true; send.disabled=true; send.textContent='بيتبعت...';
    try{
      var r=await fetch('/api/request',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(data)});
      var j=await r.json().catch(function(){return {};});
      if(r.ok&&j.ok){
        form.reset(); budget='';
        [].forEach.call(chips.querySelectorAll('.chip'),function(c){c.setAttribute('aria-pressed','false');});
        say('وصلني طلبك. هرد عليك على '+(data.contact.length>30?'الإيميل':'الرقم')+' اللي كتبته خلال 24 ساعة، ولو مشغول هقولك بالظبط هرد امتى.','ok');
        send.textContent='اتبعت';
      }else if(j.fallback==='mailto'){
        var mail='mailto:${BRAND.email}?subject='+encodeURIComponent('طلب مشروع من '+data.name)+
          '&body='+encodeURIComponent(data.project+' | الميزانية: '+data.budget+' | التواصل: '+data.contact);
        msg.innerHTML='الاستقبال وقع دلوقتي، ومش عايز طلبك يضيع. اضغط على اللينك ده وهيفتح إيميل جاهز فيه كل التفاصيل: <a href="'+mail+'" style="border-bottom:1px solid currentColor">ابعت على الإيميل</a>';
        msg.className='msg show err';
        send.disabled=false; send.textContent='ابعت الطلب';
      }else{
        say(j.error||'حصلت مشكلة وأنا ببعت. جرّب تاني أو كلّمني على لينكد إن.','err');
        send.disabled=false; send.textContent='ابعت الطلب';
      }
    }catch(err){
      say('النت فصل في النص. جرّب تاني بعد شوية.','err');
      send.disabled=false; send.textContent='ابعت الطلب';
    }
    sending=false;
  });
})();
</script>`;

  return shell({
    title: "محمود صلاح · تطوير مواقع وتطبيقات ويب وأتمتة",
    description:
      "محمود صلاح، مهندس برمجيات. ببني مواقع وتطبيقات ويب وSaaS وأتمتة ووكلاء ذكاء اصطناعي، عربي وموبايل-فيرست. ابعت تفاصيل مشروعك وهرد عليك خلال 24 ساعة.",
    body,
    extraHead: `<script type="application/ld+json">${JSON.stringify({
      "@context": "https://schema.org",
      "@type": "Person",
      name: "Mahmoud Salah",
      alternateName: "محمود صلاح",
      jobTitle: "Software Engineer",
      url: BRAND.site,
      sameAs: [BRAND.github, BRAND.linkedin, BRAND.portfolio],
      address: { "@type": "PostalAddress", addressLocality: "Mansoura", addressCountry: "EG" },
      knowsAbout: ["Web development", "SaaS", "AI agents", "Automation", "Data scraping"],
    })}</script>`,
  });
}

const PROJECTS = [
  { name: "Magic Convertor", desc: "أدوات تحويل PDF وصور ومستندات على الإنترنت، أكتر من 130 أداة.", url: "https://magic-convertor.mahmodsalah.workers.dev" },
  { name: "ملف ألمانيا", desc: "دليل Chancenkarte للمصريين: حساب النقاط، الأوراق، والخطوات.", url: "https://german-file-kit.mahmodsalah.workers.dev" },
  { name: "طبيبي (Tabeebi)", desc: "منصة حجز مواعيد للأطباء بالتخصص والمواعيد المتاحة.", url: "https://tabeebi.mahmodsalah.workers.dev" },
  { name: "Lerne Deutsch", desc: "تعلّم الألمانية بمسار يناسبك، مع امتحانات وشهادات.", url: "https://lerne-deutsch.mahmodsalah.workers.dev" },
  { name: "Orbit Tasks", desc: "مهام الفريق، بوردات، وتذكيرات في مكان واحد.", url: "https://to-do-list.mahmodsalah.workers.dev" },
  { name: "Quill", desc: "منصة تدوين للنشر والكتابة.", url: "https://blogging-platform.mahmodsalah.workers.dev" },
  { name: "AI Summit", desc: "صفحة فعالية تقنية: تذاكر، برنامج، وتسجيل حضور.", url: "https://event-page.mahmodsalah.workers.dev" },
  { name: "عقار", desc: "منصة عقارات للبحث عن وحدات في مصر.", url: "https://real-state.mahmodsalah.workers.dev" },
  { name: "Stash", desc: "خزنة روابط ومراجع بتحفظها لنفسك.", url: "https://stools.mahmodsalah.workers.dev" },
  { name: "فخامة", desc: "متجر إلكتروني لمقتنيات فاخرة.", url: "https://fakhama.mahmodsalah.workers.dev" },
  { name: "WASLA", desc: "منصة مسار مهني بتربط الناس بالفرص.", url: "https://wasla.mahmodsalah.workers.dev" },
  { name: "Meetly", desc: "اجتماعات فيديو آمنة وتعاون على الملفات.", url: "https://meetly.mahmodsalah.workers.dev" },
  { name: "Naturix", desc: "مقترح وصفات بيرتب الأكل على حسب اللي عندك في البيت، مع سعرات وقائمة مشتريات.", url: "https://naturix.mahmodsalah.workers.dev" },
  { name: "TaqwaShield AI", desc: "إضافة متصفح بتحجب المحتوى غير اللائق بالذكاء الاصطناعي.", url: "https://taqwa-shield-ai.mahmodsalah.workers.dev" },
  { name: "SIM Services", desc: "منصة التاجر والوكيل لخدمات الاتصالات.", url: "https://sim-service.mahmodsalah.workers.dev" },
  { name: "رعاية الذات للأطفال", desc: "تطبيق تعليمي بيساعد الأطفال يتعلموا مهارات رعاية الذات خطوة بخطوة.", url: "https://children-skills.mahmodsalah.workers.dev" },
  { name: "مدرسة فوده سلامه", desc: "موقع تعليمي عن الذكاء الاصطناعي: تعريفه وتاريخه وأنواعه.", url: "https://foda-salama.mahmodsalah.workers.dev" },
  { name: "رايت ووتر", desc: "منتجات مياه ونتائج، صفحة تعريفية وتواصل.", url: "https://right-water.mahmodsalah.workers.dev" },
  { name: "Sahl", desc: "تجربة تسجيل دخول بسيطة وسريعة.", url: "https://login-sahl.mahmodsalah.workers.dev" },
  { name: "كنت تعرف!", desc: "سلسلة محتوى علمي بالعربي، بتتحول لموقع بيجمع الحلقات.", url: "https://kont-ta3raf.mahmodsalah.workers.dev" },
  { name: "السيرة الذاتية", desc: "سيرتي الذاتية على الإنترنت، بالإنجليزي.", url: "https://cv.mahmodsalah.workers.dev" },
  { name: "البورتفوليو", desc: "الموقع الشخصي: المشاريع، الشهادات، والخدمات.", url: "https://md.mahmodsalah.workers.dev" },
];

function byMahmoudPage() {
  const list = PROJECTS.map(
    (p) => `<a href="${p.url}" target="_blank" rel="noopener">
      <span class="nm">${p.name}</span><span class="ar">↗</span>
      <span class="ds">${p.desc}</span>
    </a>`
  ).join("");

  const body = `
<header class="top">
  <div class="wrap row">
    <a class="logo" href="/"><span class="mark">م</span><span>محمود صلاح<small style="display:block;font-family:var(--font-body);font-size:11.5px;font-weight:400;color:var(--ink-2);letter-spacing:.3px">تطوير مواقع وتطبيقات</small></span></a>
    <nav class="nav">
      <a href="/">الرئيسية</a>
      <a href="/#services">الخدمات</a>
      <a class="btn" href="/#request">ابعت طلبك ${ICONS.arrow}</a>
    </nav>
  </div>
</header>
<main>
  <section class="page-head">
    <div class="wrap">
      <span class="eyebrow"><i></i>By Mahmoud</span>
      <h1>كل اللي بنيته، في مكان واحد.</h1>
      <p>مشاريع اشتغلت عليها وبنيتها من الصفر، أغلبها شغّال على الإنترنت دلوقتي. اضغط على أي واحد يفتح في تاب جديد.</p>
    </div>
  </section>
  <section style="padding-top:0">
    <div class="wrap">
      <div class="plist">${list}</div>
      <p style="margin-top:34px;color:var(--ink-2);font-size:15px">في حاجة منهم عجبتك وعايز حاجة زيها لمشروعك؟ <a href="/#request" style="color:var(--orange);border-bottom:1px solid currentColor">ابعتلي من هنا</a>.</p>
    </div>
  </section>
</main>
<footer>
  <div class="wrap">
    <div class="grid">
      <div class="by">
        <a class="logo" href="/"><span class="mark">م</span><span>محمود صلاح</span></a>
        <span style="font-size:14px">مهندس برمجيات · المنصورة، مصر.</span>
      </div>
      <div class="links">
        <a href="/">الخدمات</a>
        <a href="${BRAND.portfolio}" target="_blank" rel="noopener">البورتفوليو</a>
        <a href="${BRAND.linkedin}" target="_blank" rel="noopener">لينكد إن</a>
        <a href="${BRAND.github}" target="_blank" rel="noopener">جيت هاب</a>
      </div>
    </div>
    <div class="fine">
      <span>© ${new Date().getFullYear()} محمود صلاح.</span>
      <span>اتعمل على Cloudflare.</span>
    </div>
  </div>
</footer>`;

  return shell({
    title: "أعمال محمود صلاح · By Mahmoud",
    description: "مشاريع محمود صلاح: منصات SaaS، مواقع عربية، أدوات، وذكاء اصطناعي. كلها شغالة على الإنترنت.",
    body,
  });
}

/* ---------- لوحة التحكم (محمية بمفتاح) ---------- */
function adminPage() {
  const body = `
<div class="admin">
  <div class="wrap">
    <div class="bar">
      <a class="logo" href="/"><span class="mark">م</span><span>طلبات المشاريع</span></a>
      <div class="stats" id="stats"></div>
      <button class="btn ghost" id="lock" style="display:none;padding:9px 16px;font-size:14px">اقفل</button>
    </div>

    <div id="gate" style="max-width:420px;margin:8vh auto;background:var(--paper-soft);border:2px solid var(--ink);border-radius:var(--r-lg);padding:28px;box-shadow:8px 10px 0 rgba(31,26,20,.9)">
      <h2 style="font-size:1.5rem">المفتاح</h2>
      <p style="color:var(--ink-2);font-size:14.5px;margin-top:8px">الصفحة دي لمحمود بس. حط مفتاح الإدارة.</p>
      <div class="field" style="margin-top:18px">
        <input id="key" type="password" autocomplete="current-password" placeholder="admin key" style="direction:ltr">
      </div>
      <button class="btn" id="enter" style="width:100%">دخول</button>
      <p class="msg" id="gmsg"></p>
    </div>

    <div id="app" style="display:none">
      <div style="display:flex;flex-wrap:wrap;gap:8px;margin:6px 0 20px">
        <button class="chip" data-f="all" aria-pressed="true">الكل</button>
        <button class="chip" data-f="new" aria-pressed="false">جديد</button>
        <button class="chip" data-f="replied" aria-pressed="false">تم الرد</button>
        <button class="chip" data-f="archived" aria-pressed="false">مؤرشف</button>
        <button class="chip" id="refresh" aria-pressed="false">تحديث</button>
      </div>
      <div id="list"></div>
    </div>
  </div>
</div>
<script>
(function(){
  var KEY='svc_admin_key', key=localStorage.getItem(KEY)||'', filter='all', data=[];
  var gate=document.getElementById('gate'), app=document.getElementById('app'),
      list=document.getElementById('list'), gmsg=document.getElementById('gmsg'),
      stats=document.getElementById('stats'), lock=document.getElementById('lock');
  var q=new URLSearchParams(location.search);
  if(q.get('k')){ key=q.get('k'); localStorage.setItem(KEY,key); history.replaceState({},'',location.pathname); }
  function esc(s){ return String(s==null?'':s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];}); }
  function when(iso){ try{ var d=new Date(iso); return d.toLocaleString('ar-EG',{dateStyle:'medium',timeStyle:'short'}); }catch(e){ return iso; } }
  async function call(action, body){
    var r=await fetch('/api/admin',{method:'POST',headers:{'content-type':'application/json','x-admin-key':key},body:JSON.stringify(Object.assign({action:action},body||{}))});
    if(r.status===401) throw new Error('key');
    var j=await r.json();
    if(!r.ok) throw new Error(j.error||'fail');
    return j;
  }
  function render(){
    var rows=data.filter(function(x){ return filter==='all'||x.status===filter; });
    stats.innerHTML='<div><b>'+data.filter(function(x){return x.status==='new'}).length+'</b>جديد</div><div><b>'+data.length+'</b>الإجمالي</div>';
    if(!rows.length){ list.innerHTML='<div class="empty">مفيش طلبات هنا لحد دلوقتي.</div>'; return; }
    list.innerHTML=rows.map(function(x){
      return '<div class="req '+(x.status==='new'?'new':'')+'" data-id="'+esc(x.id)+'">'+
        '<div class="r-top"><span class="who">'+esc(x.name)+'</span><span class="meta">'+esc(when(x.at))+' · '+esc(x.budget||'ميزانية مش محددة')+'</span></div>'+
        '<div class="contact">'+esc(x.contact)+'</div>'+
        '<div class="body">'+esc(x.project)+'</div>'+
        '<div class="acts">'+
          (x.status!=='replied'?'<button data-a="replied">تم الرد</button>':'')+
          (x.status!=='archived'?'<button data-a="archived">أرشف</button>':'')+
          (x.status!=='new'?'<button data-a="new">رجّعه جديد</button>':'')+
          '<button class="danger" data-a="delete">حذف</button>'+
        '</div></div>';
    }).join('');
  }
  async function load(){
    try{ var j=await call('list'); data=j.requests||[]; gate.style.display='none'; app.style.display='block'; lock.style.display='inline-flex'; render(); }
    catch(e){ if(e.message==='key'){ gmsg.textContent='المفتاح غلط.'; gmsg.className='msg show err'; localStorage.removeItem(KEY); gate.style.display='block'; app.style.display='none'; lock.style.display='none'; } else { gmsg.textContent='مش عارف أوصل للسيرفر.'; gmsg.className='msg show err'; } }
  }
  document.getElementById('enter').onclick=function(){ key=document.getElementById('key').value.trim(); if(!key) return; localStorage.setItem(KEY,key); load(); };
  document.getElementById('key').addEventListener('keydown',function(e){ if(e.key==='Enter') document.getElementById('enter').click(); });
  lock.onclick=function(){ localStorage.removeItem(KEY); key=''; gate.style.display='block'; app.style.display='none'; lock.style.display='none'; };
  document.getElementById('refresh').onclick=load;
  document.querySelectorAll('[data-f]').forEach(function(b){ b.onclick=function(){ filter=b.getAttribute('data-f'); document.querySelectorAll('[data-f]').forEach(function(c){c.setAttribute('aria-pressed', c===b?'true':'false');}); render(); }; });
  list.addEventListener('click',async function(e){
    var btn=e.target.closest('button[data-a]'); if(!btn) return;
    var id=btn.closest('.req').getAttribute('data-id'), a=btn.getAttribute('data-a');
    if(a==='delete' && !confirm('تحذف الطلب نهائي؟')) return;
    btn.disabled=true;
    try{ await call(a==='delete'?'delete':'update',{id:id,status:a}); await load(); }catch(err){ btn.disabled=false; alert('حصلت مشكلة، جرّب تاني.'); }
  });
  if(key) load();
})();
</script>`;

  return shell({
    title: "طلبات المشاريع · لوحة التحكم",
    description: "لوحة إدارة طلبات المشاريع.",
    body,
    noindex: true,
  });
}

/* ---------- أدوات مساعدة ---------- */
const SEC_HEADERS = {
  "x-content-type-options": "nosniff",
  "x-frame-options": "DENY",
  "referrer-policy": "strict-origin-when-cross-origin",
  "permissions-policy": "geolocation=(), microphone=(), camera=()",
  "content-security-policy":
    "default-src 'self'; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src https://fonts.gstatic.com; img-src 'self' data:; script-src 'self' 'unsafe-inline'; form-action 'self'; base-uri 'self'; frame-ancestors 'none'",
};

function html(body, status = 200) {
  return new Response(body, {
    status,
    headers: {
      "content-type": "text/html; charset=utf-8",
      "cache-control": "public, max-age=0, must-revalidate",
      ...SEC_HEADERS,
    },
  });
}

function json(obj, status = 200) {
  return new Response(JSON.stringify(obj), {
    status,
    headers: { "content-type": "application/json; charset=utf-8", ...SEC_HEADERS },
  });
}

function esc(s) {
  return String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}

function clean(s, max) {
  return String(s == null ? "" : s)
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "")
    .trim()
    .slice(0, max);
}

// مقارنة ثابتة الوقت، عشان المفتاح ما يتخمّنش من فرق التوقيت
function safeEqual(a, b) {
  const x = String(a || ""), y = String(b || "");
  if (!x || !y || x.length !== y.length) return false;
  let diff = 0;
  for (let i = 0; i < x.length; i++) diff |= x.charCodeAt(i) ^ y.charCodeAt(i);
  return diff === 0;
}

// عدّاد في D1 بدل KV: حصة الكتابة في D1 (100 ألف/يوم) أوسع بكتير من KV (1000/يوم)
// التخزين بيشتغل على D1 لو مربوط، وإلا KV. D1 حصته اليومية أوسع بكتير
// (100 ألف كتابة/يوم) والـ KV على الخطة المجانية 1000 كتابة لكل الحساب،
// فبنجهّز الاتنين عشان الصفحة ما تقعش لو حصة KV خلصت.
const hasD1 = (env) => Boolean(env && env.DB);

async function bump(env, key, ttlSeconds) {
  if (hasD1(env)) {
    const exp = Math.floor(Date.now() / 1000) + ttlSeconds;
    await env.DB.prepare(
      "INSERT INTO rate (k, n, exp) VALUES (?, 1, ?) ON CONFLICT(k) DO UPDATE SET n = n + 1"
    ).bind(key, exp).run();
    const row = await env.DB.prepare("SELECT n FROM rate WHERE k = ?").bind(key).first();
    return row && row.n ? row.n : 1;
  }
  const cur = Number(await env.REQUESTS.get(key)) || 0;
  await env.REQUESTS.put(key, String(cur + 1), { expirationTtl: ttlSeconds });
  return cur + 1;
}

async function saveRequest(env, r) {
  if (hasD1(env)) {
    await env.DB.prepare(
      "INSERT INTO requests (id,name,contact,project,budget,status,at,ip,country,ua,ref) VALUES (?,?,?,?,?,?,?,?,?,?,?)"
    ).bind(r.id, r.name, r.contact, r.project, r.budget, "new", r.at, r.ip, r.country, r.ua, r.ref).run();
    return;
  }
  await env.REQUESTS.put(`req:${r.id}`, JSON.stringify(r));
}

async function setStatus(env, id, status) {
  if (hasD1(env)) {
    const row = await env.DB.prepare("SELECT id FROM requests WHERE id = ?").bind(id).first();
    if (!row) return false;
    await env.DB.prepare("UPDATE requests SET status = ?, updated = ? WHERE id = ?")
      .bind(status, new Date().toISOString(), id).run();
    return true;
  }
  const raw = await env.REQUESTS.get(`req:${id}`);
  if (!raw) return false;
  const rec = JSON.parse(raw);
  rec.status = status;
  rec.updated = new Date().toISOString();
  await env.REQUESTS.put(`req:${id}`, JSON.stringify(rec));
  return true;
}

async function removeRequest(env, id) {
  if (hasD1(env)) {
    await env.DB.prepare("DELETE FROM requests WHERE id = ?").bind(id).run();
    return;
  }
  await env.REQUESTS.delete(`req:${id}`);
}

function hourKey() {
  return Math.floor(Date.now() / 3600000);
}

function clientIp(request) {
  return request.headers.get("cf-connecting-ip") || request.headers.get("x-forwarded-for") || "unknown";
}

async function readAll(env, max = 300) {
  if (hasD1(env)) {
    const { results } = await env.DB.prepare(
      "SELECT id,name,contact,project,budget,status,at,country,ua,ref,updated FROM requests ORDER BY at DESC LIMIT ?"
    ).bind(max).all();
    return results || [];
  }
  const keys = [];
  let cursor;
  for (let i = 0; i < 6; i++) {
    const page = await env.REQUESTS.list({ prefix: "req:", cursor, limit: 100 });
    for (const k of page.keys) keys.push(k.name);
    if (page.list_complete) break;
    cursor = page.cursor;
  }
  keys.sort().reverse();
  const rows = await Promise.all(
    keys.slice(0, max).map(async (name) => {
      const raw = await env.REQUESTS.get(name);
      if (!raw) return null;
      try {
        return JSON.parse(raw);
      } catch {
        return null;
      }
    })
  );
  return rows.filter(Boolean);
}

/* ---------- استقبال الطلبات ---------- */
async function handleRequest(request, env, ctx) {
  const ip = clientIp(request);

  let body;
  try {
    body = await request.json();
  } catch {
    return json({ ok: false, error: "الطلب مش مظبوط، جرّب تاني." }, 400);
  }

  // فخ العناكب: خانة مخفية، أي حد يملأها بوت
  if (clean(body.site, 200)) return json({ ok: true, skipped: true });

  // الوقت اللي قعد فيه يكتب، البوتات بتبعت في لحظة
  const t = Number(body.t) || 0;
  const elapsed = Date.now() - t;
  if (!t || elapsed < 4000 || elapsed > 6 * 3600 * 1000) {
    return json({ ok: false, error: "الصفحة قعدت مفتوحة فترة. اعمل تحديث وجرّب تاني." }, 400);
  }

  const name = clean(body.name, 80);
  const contact = clean(body.contact, 120);
  const project = clean(body.project, 4000);
  const budget = clean(body.budget, 60);

  if (name.length < 2) return json({ ok: false, error: "اكتب اسمك." }, 400);
  if (contact.length < 4) return json({ ok: false, error: "محتاج وسيلة تواصل." }, 400);
  if (project.length < 15) return json({ ok: false, error: "اكتب سطرين عن المشروع." }, 400);
  if (!BUDGETS.includes(budget)) return json({ ok: false, error: "اختار الميزانية." }, 400);

  // حد أقصى للإرسال: 3 في الساعة من نفس الجهاز، و60 للصفحة كلها.
  // لو العدّاد نفسه وقع، بنكمّل ونحاول نخزّن: التخزين هو اللي مهم.
  let perIp = 0, global = 0;
  try {
    perIp = await bump(env, `rl:${ip}:${hourKey()}`, 3700);
    global = await bump(env, `gl:${hourKey()}`, 3700);
  } catch (err) {
    console.error("ratelimit failed", err && err.stack ? err.stack : String(err));
  }
  if (perIp > 3) return json({ ok: false, error: "وصلت لحد الإرسال من الجهاز ده. كلّمني على لينكد إن أو جرّب بعد ساعة." }, 429);
  if (global > 60) return json({ ok: false, error: "الاستقبال مقفول مؤقتاً. جرّب بعد شوية." }, 429);

  const now = new Date();
  const id = now.toISOString().replace(/[-:.TZ]/g, "").slice(0, 14) + "-" + crypto.randomUUID().slice(0, 6);
  const record = {
    id,
    name,
    contact,
    project,
    budget,
    status: "new",
    at: now.toISOString(),
    ip,
    country: request.headers.get("cf-ipcountry") || "",
    ua: clean(request.headers.get("user-agent"), 200),
    ref: clean(request.headers.get("referer"), 200),
  };

  try {
    await saveRequest(env, record);
  } catch (err) {
    // لو التخزين وقع (زي ما بيحصل لما حصة الكتابة تخلص)، بنقول للزائر يبعت على الإيميل
    // بدل ما الطلب يضيع في السكوت.
    console.error("store failed", err && err.stack ? err.stack : String(err));
    return json({ ok: false, fallback: "mailto", error: "الاستقبال مش شغال دلوقتي." }, 503);
  }

  // تنبيه اختياري: لو فيه NOTIFY_WEBHOOK مضبوط (بوت تليجرام أو أي ويبهوك) بيتبعت في نفس اللحظة
  const hook = env.NOTIFY_WEBHOOK;
  if (hook) {
    ctx.waitUntil(
      fetch(hook, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          text: `طلب مشروع جديد\n${name} · ${contact}\nالميزانية: ${budget}\n${project.slice(0, 600)}`,
        }),
      }).catch(() => {})
    );
  }

  return json({ ok: true, id });
}

/* ---------- لوحة التحكم ---------- */
async function handleAdmin(request, env) {
  const ip = clientIp(request);
  let attempts = 0;
  try {
    attempts = await bump(env, `adm:${ip}:${hourKey()}`, 3700);
  } catch (err) {
    console.error("admin ratelimit failed", err && err.stack ? err.stack : String(err));
  }
  if (attempts > 40) return json({ ok: false, error: "محاولات كتير. استنى شوية." }, 429);

  const key = request.headers.get("x-admin-key") || "";
  if (!env.ADMIN_KEY || !safeEqual(key, env.ADMIN_KEY)) {
    return json({ ok: false, error: "المفتاح غلط." }, 401);
  }

  let body;
  try {
    body = await request.json();
  } catch {
    return json({ ok: false, error: "طلب غير مفهوم." }, 400);
  }

  const action = body.action;

  if (action === "list") {
    const rows = await readAll(env);
    return json({ ok: true, count: rows.length, requests: rows });
  }

  const id = clean(body.id, 80);
  if (!id) return json({ ok: false, error: "مفيش رقم طلب." }, 400);

  if (action === "delete") {
    await removeRequest(env, id);
    return json({ ok: true, deleted: id });
  }

  if (action === "update") {
    const status = clean(body.status, 20);
    if (!["new", "replied", "archived"].includes(status)) return json({ ok: false, error: "حالة غير معروفة." }, 400);
    const found = await setStatus(env, id, status);
    if (!found) return json({ ok: false, error: "الطلب مش موجود." }, 404);
    return json({ ok: true, id, status });
  }

  return json({ ok: false, error: "إجراء غير معروف." }, 400);
}

/* ---------- صفحات بسيطة ---------- */
function notFoundPage() {
  return shell({
    title: "الصفحة مش موجودة · محمود صلاح",
    description: "الصفحة اللي بتدور عليها مش موجودة.",
    noindex: true,
    body: `<div class="wrap" style="min-height:80vh;display:grid;place-items:center;text-align:center">
      <div>
        <h1 style="font-size:clamp(2rem,6vw,3.4rem)">الصفحة دي مش موجودة.</h1>
        <p style="color:var(--ink-2);margin-top:14px">يمكن اللينك قديم أو فيه غلطة صغيرة.</p>
        <p style="margin-top:26px"><a class="btn" href="/">رجّعني للرئيسية ${ICONS.arrow}</a></p>
      </div></div>`,
  });
}

function serverErrorPage() {
  return shell({
    title: "حصلت مشكلة · محمود صلاح",
    description: "خطأ مؤقت.",
    noindex: true,
    body: `<div class="wrap" style="min-height:80vh;display:grid;place-items:center;text-align:center">
      <div>
        <h1 style="font-size:clamp(1.8rem,5vw,2.8rem)">حصلت مشكلة عندنا.</h1>
        <p style="color:var(--ink-2);margin-top:14px">جرّب تحديث الصفحة بعد دقيقة، أو كلّمني على لينكد إن.</p>
        <p style="margin-top:26px"><a class="btn" href="/">الرئيسية</a></p>
      </div></div>`,
  });
}

/* ---------- الراوتر ---------- */
export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    const path = url.pathname.replace(/\/+$/, "") || "/";

    try {
      if (request.method === "POST" && path === "/api/request") return await handleRequest(request, env, ctx);
      if (request.method === "POST" && path === "/api/admin") return await handleAdmin(request, env);

      if (request.method !== "GET" && request.method !== "HEAD") {
        return json({ ok: false, error: "method not allowed" }, 405);
      }

      if (path === "/") return html(homePage());
      if (path === "/by-mahmoud") return html(byMahmoudPage());
      if (path === "/admin") return html(adminPage());

      if (path === "/robots.txt") {
        return new Response(`User-agent: *\nAllow: /\nDisallow: /admin\nSitemap: ${BRAND.site}/sitemap.xml\n`, {
          headers: { "content-type": "text/plain; charset=utf-8", ...SEC_HEADERS },
        });
      }
      if (path === "/sitemap.xml") {
        const xml = `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>${BRAND.site}/</loc><priority>1.0</priority></url><url><loc>${BRAND.site}/by-mahmoud</loc><priority>0.7</priority></url></urlset>`;
        return new Response(xml, { headers: { "content-type": "application/xml; charset=utf-8", ...SEC_HEADERS } });
      }
      if (path === "/health") {
        return json({ ok: true, service: "services", ts: new Date().toISOString() });
      }
      if (path === "/favicon.ico" || path === "/favicon.svg") {
        return new Response("", { status: 204 });
      }

      return html(notFoundPage(), 404);
    } catch (err) {
      console.error("worker error", err && err.stack ? err.stack : String(err));
      return html(serverErrorPage(), 500);
    }
  },
};
