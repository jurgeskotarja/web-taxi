/* ============================================================
  SCRIPT — StrEet TAXI
  - Konfigurime çmimesh
  - Llogaritësi i çmimit
  - Galeria (opsionale nga index.json)
  - I18N: përkthim i plotë për gjithë faqen + legal pages
============================================================ */

// -------------------- KONFIGURIMET --------------------
const CONFIG = {
  companyName: "StrEet TAXI",
  phoneE164: "+355684870700",
  whatsappNumber: "355684870700",
  bookingFormUrl: "https://forms.gle/your-form",
  base: 4.00, perKm: 1.50, perMin: 0.50, nightMultiplier: 1.2, childFee: 3.00, xlFee: 6.00
};

// -------------------- UTILS --------------------
function euro(n){ return new Intl.NumberFormat('de-DE',{style:'currency',currency:'EUR'}).format(n); }
function setText(sel, value){ const el = document.querySelector(sel); if(el) el.textContent = value; }
function setAttr(sel, attr, value){ const el = document.querySelector(sel); if(el) el.setAttribute(attr, value); }

// -------------------- SINKRONIZO ÇMIMET NË UI --------------------
function syncPricing(){
  setText("#conf-base", CONFIG.base.toFixed(2));
  setText("#conf-perkm", CONFIG.perKm.toFixed(2));
  setText("#conf-permin", CONFIG.perMin.toFixed(2));
  setText("#conf-nightmult", CONFIG.nightMultiplier.toFixed(2));
  setText("#conf-child", CONFIG.childFee.toFixed(2));
  setText("#conf-xl", CONFIG.xlFee.toFixed(2));
}
syncPricing();

// -------------------- WHATSAPP LINK --------------------
const wa = document.getElementById("whatsapp-link");
if (wa) {
  wa.href = `https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent("Pershendetje StrEet TAXI, dua të bëj një rezervim.")}`;
}
const wainline = document.getElementById("wa-inline"); if (wainline) wainline.href = wa ? wa.href : `https://wa.me/${CONFIG.whatsappNumber}`;

setText("#year", new Date().getFullYear().toString());

// -------------------- GALERIA OPSIONALE (nëse ekziston /gallery/index.json) --------------------
(async ()=>{
  try{
    const r = await fetch('gallery/index.json'); if(!r.ok) return;
    const files = await r.json();
    const grid = document.getElementById('gallery-grid'); if(!grid) return;
    files.forEach(f=>{
      const img=new Image();
      img.src='gallery/'+f; img.alt='StrEet TAXI car photo';
      grid.appendChild(img);
    });
  }catch(_e){}
})();

// -------------------- LLOGARITËSI I ÇMIMIT --------------------
const quoteForm = document.getElementById("quote-form");
if (quoteForm){
  quoteForm.addEventListener("submit",(e)=>{
    e.preventDefault();
    const pickup = document.getElementById("pickup").value.trim();
    const dropoff = document.getElementById("dropoff").value.trim();
    const whenStr = document.getElementById("when").value;
    const passengers = parseInt(document.getElementById("passengers").value,10);
    const distance = parseFloat(document.getElementById("distance").value);
    const duration = parseFloat(document.getElementById("duration").value);
    const extras = document.getElementById("extras").value;
    if(!pickup || !dropoff || !whenStr || !distance || !duration) return;

    const when = new Date(whenStr);
    const isNight = (when.getHours() >= 22 || when.getHours() < 6);

    let price = CONFIG.base + CONFIG.perKm*distance + CONFIG.perMin*duration;
    if(isNight) price *= CONFIG.nightMultiplier;
    if(extras==="child") price += CONFIG.childFee;
    if(extras==="xl") price += CONFIG.xlFee;

    const range = `${euro(price*0.9)} – ${euro(price*1.1)} (est.)`;
    setText("#price-text", `${range} • ${distance.toFixed(1)} km • ${duration.toFixed(0)} min`);

    const details = {pickup, dropoff, when: when.toISOString(), passengers, distance_km: distance, duration_min: duration, extras};
    const query = encodeURIComponent(JSON.stringify(details));
    const bookUrl = CONFIG.bookingFormUrl.includes("http") ? `${CONFIG.bookingFormUrl}?prefill=${query}` : "#";
    const bookLink = document.getElementById("book-link"); if (bookLink) bookLink.href = bookUrl;

    document.getElementById("quote-result").classList.remove("hidden");
  });

  document.getElementById("reset").addEventListener("click",()=>{
    quoteForm.reset();
    document.getElementById("quote-result").classList.add("hidden");
  });
}

/* ============================================================
  I18N — Fjalori i plotë
  - Çelësat përputhen me data-i18n="..."
  - Përfshihen edhe metat (title/description) dhe faqet ligjore
============================================================ */
const translations = {
  sq: {
    // META
    "meta.title": "StrEet TAXI — Taksi elektrike • Tiranë",
    "meta.desc":  "StrEet TAXI: taksi elektrike 24/7 në Tiranë. Çmime transparente, transfertë aeroporti, rezervime me telefon ose WhatsApp.",
    // BRAND & NAV
    "brand.title":"StrEet TAXI",
    "brand.sub":"Taksi elektrike • 24/7 • Qytet & Aeroport",
    "nav.book":"Rezervo",
    "nav.prices":"Çmimet",
    "nav.about":"Rreth Nesh",
    "nav.gallery":"Galeria",
    "nav.contact":"Kontakt",
    // HERO
    "hero.title":"Transferta në Rinas ✈️ (TIA) & në të gjithë Shqipërinë, Kosovë, Maqedoni dhe Mali i Zi.",
    "hero.kicker":"Go electric",
    "hero.text":"Konfirmo me WhatsApp ose telefon. Pranojmë cash & kartë.",
    "hero.cta.features":"Rreth nesh",
    "hero.cta.call":"Telefono +355 68 48 70 700",
    "hero.cta.wa":"Na shkruaj në WhatsApp",
    "badge.airport":"✈️ Pritje/Dërgesa Aeroport",
    "badge.service":"🕐 Shërbim 24/7",
    "badge.electric":"⚡ Taksi Elektrike",
    "badge.child":"👶 Ulëse për fëmijë",
    "badge.wifi":"📶 Wi-Fi",
    "badge.pay":"💳 Kartë & Cash",
    "badge.suv":"🚙 SUV komod",
    "qr.call":"Skano për të na telefonuar",
    "qr.wa":"Skano për të hapur WhatsApp",
    "quote.title":"Përllogaritje paraprake e menjëhershme:",
    // QUOTE
    "quote.desc":"Përdor Google Maps për distancën (km) dhe kohëzgjatjen (min), pastaj merr një vlerësim.",
    "quote.pickup.label":"Adresa e nisjes",
    "quote.dropoff.label":"Adresa e mbërritjes",
    "quote.when.label":"Data & ora",
    "quote.pax.label":"Nr. Pasagjerë",
    "quote.distance.label":"Distanca (km)",
    "quote.duration.label":"Kohëzgjatja (min)",
    "quote.extras.label":"Ekstra",
    "quote.extras.none":"Asgjë",
    "quote.extras.child":"Sedilje fëmije",
    "quote.extras.xl":"Makinë XL",
    "quote.calc":"Llogarit çmimin",
    "quote.yourprice":"Çmimi yt",
    "quote.book":"Rezervo me formular",
    "quote.reset":"Fillo nga e para",
    "quote.note":"Çmimi mund të ndryshojë nëse ndryshon rruga/koha. Zbatohen shtesa nate/XL/sedilje fëmije.",
   // ABOUT
    "about.title":"Rreth nesh",
    "about.zero":"Zero ndotje",
    "about.zero_txt":"Udhëtime të pastra e të qeta.",
    "about.charge":"Planifikim karikimi",
    "about.charge_txt":"Pa vonesa kudo dhe kurdo gati aty për ju.",
    "about.comfort":"Komoditet kabine",
    "about.comfort_txt":"A/C e ngrohje të parapërgatitura.",
    "about.wifi":"Wi-Fi",
    "about.wifi_txt":"Qëndro online gjatë udhëtimit tënd.",
    "about.pay":"Kartë & Cash",
    "about.pay_txt":"Apple/Google Pay & pagesë me link.",
    "about.child":"Ulëse për fëmije",
    "about.child_txt":"Pa pagesë. Mjafton të na njoftoni përpara.",
    // PRICING
    "pricing.title":"Çmime transparente",
    "pricing.base":"Tarifa bazë:",
    "pricing.perkm":"Për km:",
    "pricing.permin":"Për minutë:",
    "pricing.night":"Natën (22:00–06:00):",
    "pricing.extra":"Ulëse për fëmije:",
    "pricing.xl":"XL:",
    // GALLERY
    "gallery.title":"Foto",
    "gallery.desc":"Foto reale të makinës sonë elektrike. Komoditet & luks bashkë.",
    // CONTACT & FOOTER
    "contact.title":"Kontakt",
    "contact.phone":"Telefon:",
    "contact.chat":"Kliko dhe bisedo tani.",
    "contact.area":"Zona e shërbimit: Transferta në Rinas ✈️ (TIA) &amp; në gjithë Shqipërinë, Kosovë, Maqedoni e Mal të Zi.",
    "contact.privacy":"Privatësia",
    "contact.terms":"Kushtet",
    "contact.imprint":"Imprint",
    "footer.line":"Taksi elektrike • Të gjitha të drejtat e rezervuara.",
    // LEGAL PAGES
    "legal.back":"Mbrapa",
    "privacy.title":"Politika e privatësisë",
    "privacy.p1":"Përpunojmë vetëm të dhënat e nevojshme për rezervime: emër, telefon, nisje/mbërritje dhe orar.",
    "privacy.li.controller":"Kontrolluesi: StrEet TAXI",
    "privacy.li.purpose":"Qëllimi: menaxhimi i rezervimeve dhe suporti klientit",
    "privacy.li.basis":"Baza ligjore: përmbushja e kontratës",
    "privacy.li.retention":"Ruajtja: deri në 12 muaj",
    "terms.title":"Kushtet e shërbimit",
    "terms.li.cancel":"Anulim falas deri 2 orë para nisjes; pas kësaj mund të aplikohet tarifë.",
    "terms.li.wait":"Koha e pritjes e përfshirë: 5 min; më pas €0.50/min.",
    "terms.li.noshow":"Mos-paraqitje: shoferi pret 10 min (përveç nëse bie dakord ndryshe).",
    "terms.li.pay":"Pagesa: cash, kartë, ose link online.",
    "imprint.title":"Imprint",
    "imprint.block":"StrEet TAXI\nAdresa\nQytet, Shtet\nEmail: bookings@street.taxi\nTel: +355 68 48 70 700"
  },

  en: {
    "meta.title":"StrEet TAXI — Electric taxis • Tirana",
    "meta.desc":"StrEet TAXI: 24/7 electric taxi in Tirana. Transparent prices, airport transfer, book via phone or WhatsApp.",
    "brand.title":"StrEet TAXI",
    "brand.sub":"Electric taxi • 24/7 • City & Airport",
    "nav.book":"Book now",
    "nav.prices":"Prices",
    "nav.about":"About Us",
    "nav.gallery":"Gallery",
    "nav.contact":"Contact",
    "hero.title":"Airport transfers ✈️ (TIA) & all across Albania, Kosovo, Macedonia and Montenegro.",
    "hero.kicker":"Go electric",
    "hero.text":"Confirm via WhatsApp or phone. Cash & cards accepted.",
    "hero.cta.features":"About us",
    "hero.cta.call":"Call +355 68 48 70 700",
    "hero.cta.wa":"Message us on WhatsApp",
    "badge.airport":"✈️ Airport pickup / drop",
    "badge.service":"🕐 24/7 Service",
    "badge.electric":"⚡ Electric Taxi",
    "badge.child":"👶 Child seat",
    "badge.wifi":"📶 Wi-Fi",
    "badge.pay":"💳 Card & Cash",
    "badge.suv":"🚙 Comfy SUV",
    "qr.call":"Scan to call us now",
    "qr.wa":"Scan to open WhatsApp",
    "quote.title":"Calculate now",
    "quote.desc":"Use Google Maps to read distance (km) & duration (min), then get an estimate.",
    "quote.pickup.label":"Pickup address",
    "quote.dropoff.label":"Dropoff address",
    "quote.when.label":"Date & time",
    "quote.pax.label":"Passengers",
    "quote.distance.label":"Distance (km)",
    "quote.duration.label":"Duration (min)",
    "quote.extras.label":"Extras",
    "quote.extras.none":"None",
    "quote.extras.child":"Child seat",
    "quote.extras.xl":"XL vehicle",
    "quote.calc":"Calculate price",
    "quote.yourprice":"Your price",
    "quote.book":"Book via form",
    "quote.reset":"Start over",
    "quote.note":"Final price may change if route/time changes. Night/XL/child seat surcharges apply.",
    "about.title":"About Us",
    "about.zero":"Zero-emission",
    "about.zero_txt":"Clean, quiet rides.",
    "about.charge":"Charge-aware",
    "about.charge_txt":"No delays, anywhere and anytime, ready there for you.",
    "about.comfort":"Cabin comfort",
    "about.comfort_txt":"Pre-conditioned A/C & heating.",
    "about.wifi":"Wi-Fi hotspot",
    "about.wifi_txt":"Stay online on the go.",
    "about.pay":"Card & cash",
    "about.pay_txt":"Apple/Google Pay/ Paypal & pay-by-link.",
    "about.child":"Child seats",
    "about.child_txt":"For free. On request at booking.",
    "pricing.title":"Transparent prices",
    "pricing.base":"Base fee:",
    "pricing.perkm":"Per km:",
    "pricing.permin":"Per minute:",
    "pricing.night":"Night (22:00–06:00):",
    "pricing.extra":"Child seat:",
    "pricing.xl":"XL:",
    "gallery.title":"Gallery",
    "gallery.desc":"Real photos of our electric car. Comfort & luxury in one.",
    "contact.title":"Contact",
    "contact.phone":"Phone:",
    "contact.chat":"Chat",
    "contact.area":"Operating area: Transfers to Rinas ✈️ (TIA) &amp; throughout Albania, Kosovo, Macedonia and Montenegro.",
    "contact.privacy":"Privacy",
    "contact.terms":"Terms",
    "contact.imprint":"Imprint",
    "footer.line":"Electric taxi • All rights reserved.",
    "legal.back":"Back",
    "privacy.title":"Privacy Policy",
    "privacy.p1":"We process only the data needed to manage bookings: name, phone, pickup/dropoff and time.",
    "privacy.li.controller":"Controller: StrEet TAXI",
    "privacy.li.purpose":"Purpose: manage bookings and customer support",
    "privacy.li.basis":"Legal basis: contract performance",
    "privacy.li.retention":"Retention: up to 12 months",
    "terms.title":"Terms & Conditions",
    "terms.li.cancel":"Free cancellation up to 2 hours before pickup; after that a fee may apply.",
    "terms.li.wait":"Waiting time included: 5 minutes; then €0.50/min.",
    "terms.li.noshow":"No-show: driver waits 10 minutes unless otherwise agreed.",
    "terms.li.pay":"Payment: cash, card, or online link.",
    "imprint.title":"Imprint",
    "imprint.block":"StrEet TAXI\nAddress\nCity, Country\nEmail: bookings@street.taxi\nPhone: +355 68 48 70 700"
  }
};

/* -------------------- APLIKIMI I GJUHËS --------------------
   - Zëvendëson të gjithë elementët me data-i18n
   - Ndryshon edhe <title> dhe meta description
------------------------------------------------------------ */
function applyLang(lang){
  const dict = translations[lang] || translations.sq;

  // 1) Tekste me data-i18n
  document.querySelectorAll("[data-i18n]").forEach(el=>{
    const key = el.getAttribute("data-i18n");
    const val = dict[key];
    if(!val) return;
    if (el.tagName === "META"){
      el.setAttribute("content", val);
    } else {
      el.textContent = val;
    }
  });

  // 2) Ndrysho lang në <html>
  document.documentElement.setAttribute("lang", lang);

  // 3) Ruaj preferencën
  try{ localStorage.setItem("lang", lang); }catch{}

  // 4) Vendos gjendjen e butonit aktiv
  const w = document.getElementById('lang-widget');
  if (w){
    w.querySelectorAll('.lang-btn').forEach(b=>{
      b.classList.toggle('active', b.dataset.lang === lang);
    });
  }

  // 5) Përditëso placeholderët e inputeve
  if (lang === "en"){
    setAttr("#pickup","placeholder","e.g., Skanderbeg Square, Tirana");
    setAttr("#dropoff","placeholder","e.g., TIA Airport");
  } else {
    setAttr("#pickup","placeholder","p.sh., Sheshi Skënderbej, Tiranë");
    setAttr("#dropoff","placeholder","p.sh., Aeroporti TIA");
  }
}

/* -------------------- INICIALIZIMI -------------------- */
(function initI18N(){
  const saved = localStorage.getItem('lang') || 'sq'; // default shqip
  applyLang(saved);

  const w = document.getElementById('lang-widget');
  if(!w) return;
  w.addEventListener('click', (e)=>{
    const btn = e.target.closest('.lang-btn'); if(!btn) return;
    applyLang(btn.dataset.lang);               // ndryshim i menjëhershëm
  });
})();
