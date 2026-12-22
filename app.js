/* ===== Edit wedding details here ===== */
const CONFIG = {
  weddingStart: "2027-02-12T20:45:00+05:30",   // Lagna (auspicious time)
  whatsapp: "919830000000",                    // RSVP number, country code, no +
  // Groom & bride photos (shown above their names). Paste an image link: "https://…" or a file like "assets/groom.webp".
  // Leave "" to show the built-in placeholder. A link that fails to load also falls back to the placeholder.
  photos: {
    groom: "",
    bride: ""
  },
  // Background music: one song per language. The song switches when the guest changes language.
  music: {
    bn: { file: "assets/barondala.mp3",  title: "বরণডালা সাজা", artist: "Arundhati · Madhuraa Bhattacharya" },
    en: { file: "assets/aaj-sajeya.mp3", title: "Aaj Sajeya",   artist: "" }
  },
  venues: [
    { id: "groom", bn: "বরের বাড়ি", en: "Groom's home",
      addrBn: "১৮/২, ডায়মন্ড হারবার রোড, বেহালা, কলকাতা ৭০০০৩৪", addrEn: "18/2, Diamond Harbour Road, Behala, Kolkata 700034",
      map: "Diamond Harbour Road, Behala, Kolkata" },
    { id: "hall", bn: "বিবাহ বাসর", en: "Wedding venue",
      addrBn: "শুভম ব্যাঙ্কোয়েট, বালিগঞ্জ সার্কুলার রোড, কলকাতা ৭০০০১৯", addrEn: "Shubham Banquet, Ballygunge Circular Road, Kolkata 700019",
      map: "Ballygunge Circular Road, Kolkata" },
    { id: "reception", bn: "বৌভাতের প্রীতিভোজ", en: "Reception hall",
      addrBn: "সঙ্গম ব্যাঙ্কোয়েট, জেমস লং সরণি, বেহালা, কলকাতা ৭০০০৩৪", addrEn: "Sangam Banquet, James Long Sarani, Behala, Kolkata 700034",
      map: "James Long Sarani, Behala, Kolkata" }
  ],
  events: [
    { id: "aiburo", dateBn: "বুধবার, ১০ ফেব্রুয়ারি", dateEn: "Wednesday, 10 February",
      start: "2027-02-10T12:30:00+05:30", end: "2027-02-10T15:30:00+05:30",
      timeBn: "দুপুর ১২:৩০", timeEn: "12:30 PM", venue: "groom",
      bn: "আইবুড়োভাত", en: "Aiburobhat",
      descBn: "অবিবাহিত জীবনের শেষ ভোজ — মা ও পিসিমাদের হাতে সাজানো পঞ্চব্যঞ্জন। পরিবারের সবাই একসঙ্গে।",
      descEn: "Arnab's last meal as a bachelor — a lavish spread served by his mother and aunts, with the whole family around." },
    { id: "holud", dateBn: "শুক্রবার, ১২ ফেব্রুয়ারি", dateEn: "Friday, 12 February",
      start: "2027-02-12T07:30:00+05:30", end: "2027-02-12T10:30:00+05:30",
      timeBn: "সকাল ৭:৩০", timeEn: "7:30 AM", venue: "groom",
      bn: "দধি মঙ্গল ও গায়ে হলুদ", en: "Dodhi Mongol & Gaye Holud",
      descBn: "ভোরে দধি মঙ্গল, তারপর বরের গায়ে হলুদ। হলুদ আর তত্ত্ব রওনা দেবে কনের বাড়ি। হলুদ পোশাক পরে আসুন।",
      descEn: "A dawn meal of curd and chira, then turmeric for the groom. The turmeric and tattva are then sent to the bride's home. Wear yellow." },
    { id: "biye", dateBn: "শুক্রবার, ১২ ফেব্রুয়ারি", dateEn: "Friday, 12 February",
      start: "2027-02-12T17:30:00+05:30", end: "2027-02-13T01:00:00+05:30",
      timeBn: "বরযাত্রী বিকেল ৫:৩০ · লগ্ন রাত ৮:৪৫", timeEn: "Borjatri 5:30 PM · Lagna 8:45 PM", venue: "hall", main: true,
      bn: "বরযাত্রী ও শুভ বিবাহ", en: "Borjatri & the Wedding",
      descBn: "টোপর পরে বরের যাত্রা শুরু বেহালা থেকে। বিবাহ বাসরে বরণ, মালা বদল, শুভদৃষ্টি, সাত পাক ও সিঁদুর দান। রাতে বিয়েবাড়ির ভোজ।",
      descEn: "The groom sets off in his topor from Behala. At the venue: Bor Boron, Mala Badal, Shubho Drishti, Saat Paak and Sindoor Daan, then the wedding feast." },
    { id: "bouboron", dateBn: "শনিবার, ১৩ ফেব্রুয়ারি", dateEn: "Saturday, 13 February",
      start: "2027-02-13T16:00:00+05:30", end: "2027-02-13T19:00:00+05:30",
      timeBn: "বিকেল ৪টা", timeEn: "4:00 PM", venue: "groom",
      bn: "বধূবরণ", en: "Bou Boron",
      descBn: "নতুন বউয়ের গৃহপ্রবেশ — দুধে-আলতায় পা রেখে, উলু আর শাঁখের আওয়াজে বরণ।",
      descEn: "Rupsha's first arrival at her new home — she steps through milk and alta, welcomed with ululation and conch shells." },
    { id: "boubhat", dateBn: "রবিবার, ১৪ ফেব্রুয়ারি", dateEn: "Sunday, 14 February",
      start: "2027-02-14T19:30:00+05:30", end: "2027-02-14T23:30:00+05:30",
      timeBn: "সন্ধ্যা ৭:৩০", timeEn: "7:30 PM", venue: "reception",
      bn: "বৌভাত ও প্রীতিভোজ", en: "Bou Bhaat & Reception",
      descBn: "নববধূর হাতে অন্ন গ্রহণ, তারপর প্রীতিভোজ — ভেটকি পাতুরি থেকে মিষ্টি দই। আমাদের আনন্দে সামিল হোন।",
      descEn: "The new bride serves rice to the family, followed by the reception dinner — from bhetki paturi to mishti doi." }
  ]
};
/* ===================================== */

const root = document.documentElement;
const bnDigits = s => String(s).replace(/\d/g, d => "০১২৩৪৫৬৭৮৯"[d]);
const lang = () => root.dataset.lang;
const T = (bn, en) => `<span class="t-bn">${bn}</span><span class="t-en">${en}</span>`;
const venueOf = id => CONFIG.venues.find(v => v.id === id);

// Language toggle
const langBtn = document.getElementById("langBtn");
function setLang(l) {
  root.dataset.lang = l; root.lang = l;
  langBtn.textContent = l === "bn" ? "EN" : "বাং";
  tick(); renderMap(currentVenue);
  window.dispatchEvent(new Event("langchange"));
}
langBtn.addEventListener("click", () => setLang(lang() === "bn" ? "en" : "bn"));

// Google Calendar link
const gcal = ev => {
  const f = s => new Date(s).toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
  const v = venueOf(ev.venue);
  const p = new URLSearchParams({ action: "TEMPLATE", text: `${ev.en} · Arnab & Rupsha`, dates: `${f(ev.start)}/${f(ev.end)}`, details: ev.descEn, location: v.addrEn });
  return `https://calendar.google.com/calendar/render?${p}`;
};

// Timeline
document.getElementById("timeline").innerHTML = CONFIG.events.map((ev, i) => {
  const v = venueOf(ev.venue);
  return `<li class="ev${ev.main ? " main" : ""}">
    <div class="ev-num" aria-hidden="true">${"০১২৩৪৫৬৭৮৯"[i + 1]}</div>
    <div class="ev-body">
      <p class="ev-date">${T(ev.dateBn + " · " + ev.timeBn, ev.dateEn + " · " + ev.timeEn)}</p>
      <h3>${T(ev.bn, ev.en)}</h3>
      <p>${T(ev.descBn, ev.descEn)}</p>
      <div class="ev-actions">
        <a href="#venue" data-venue="${v.id}" class="vlink">${T(v.bn, v.en)}</a>
        <a href="${gcal(ev)}" target="_blank" rel="noopener">${T("ক্যালেন্ডারে যোগ করুন", "Add to calendar")}</a>
      </div>
    </div>
  </li>`;
}).join("");

// RSVP event checkboxes
document.getElementById("eventChecks").insertAdjacentHTML("beforeend", CONFIG.events.map(ev =>
  `<label class="pill"><input type="checkbox" name="events" value="${ev.id}" checked><span>${T(ev.bn, ev.en)}</span></label>`).join(""));

// Venues + map
let currentVenue = "groom";
const list = document.getElementById("venueList");
list.innerHTML = CONFIG.venues.map(v => `<button type="button" role="tab" data-id="${v.id}">
  <b>${T(v.bn, v.en)}</b><span>${T(v.addrBn, v.addrEn)}</span>
  <small>${T(CONFIG.events.filter(e => e.venue === v.id).map(e => e.bn).join(" · "), CONFIG.events.filter(e => e.venue === v.id).map(e => e.en).join(" · "))}</small>
  <a href="https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(v.addrEn)}" target="_blank" rel="noopener">${T("পথনির্দেশ →", "Directions →")}</a>
</button>`).join("");
function renderMap(id) {
  currentVenue = id;
  const v = venueOf(id);
  list.querySelectorAll("button").forEach(b => b.setAttribute("aria-selected", b.dataset.id === id));
  const src = `https://maps.google.com/maps?q=${encodeURIComponent(v.map)}&z=14&output=embed&hl=${lang()}`;
  const fr = document.getElementById("mapFrame");
  if (fr.src !== src) fr.src = src;
}
list.addEventListener("click", e => { const b = e.target.closest("button"); if (b && !e.target.closest("a")) renderMap(b.dataset.id); });
document.addEventListener("click", e => { const a = e.target.closest(".vlink"); if (a) renderMap(a.dataset.venue); });

// Countdown
const target = new Date(CONFIG.weddingStart).getTime();
function tick() {
  let ms = Math.max(0, target - Date.now());
  const d = Math.floor(ms / 864e5), h = Math.floor(ms / 36e5) % 24, m = Math.floor(ms / 6e4) % 60, s = Math.floor(ms / 1e3) % 60;
  const fmt = n => { const t = String(n).padStart(2, "0"); return lang() === "bn" ? bnDigits(t) : t; };
  ["d", "h", "m", "s"].forEach((k, i) => document.getElementById("cd-" + k).textContent = fmt([d, h, m, s][i]));
}
setInterval(tick, 1000);

// RSVP -> WhatsApp
const form = document.getElementById("rsvpForm");
const F = form.elements;
form.addEventListener("change", () => {
  const no = form.querySelector('[name=attend]:checked').value === "no";
  document.getElementById("eventChecks").disabled = no;
  F.guests.disabled = no; F.bus.disabled = no;
});
form.addEventListener("submit", e => {
  e.preventDefault();
  const err = document.getElementById("formErr");
  const name = F.name.value.trim();
  if (!name) { err.textContent = lang() === "bn" ? "অনুগ্রহ করে আপনার নাম লিখুন।" : "Please enter your name."; F.name.focus(); return; }
  err.textContent = "";
  const yes = form.querySelector('[name=attend]:checked').value === "yes";
  const evs = [...form.querySelectorAll('[name=events]:checked')].map(c => CONFIG.events.find(x => x.id === c.value).en);
  const lines = [
    "RSVP · Arnab & Rupsha's wedding (groom's side)",
    `Name: ${name}`, F.phone.value.trim() && `Phone: ${F.phone.value.trim()}`,
    yes ? `Attending: Yes (${F.guests.value} guest${F.guests.value > 1 ? "s" : ""})` : "Attending: Sorry, can't make it",
    yes && evs.length && `Events: ${evs.join(", ")}`,
    yes && F.bus.checked && "Borjatri bus: Yes",
    F.note.value.trim() && `Wish: ${F.note.value.trim()}`
  ].filter(Boolean).join("\n");
  const url = `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(lines)}`;
  document.getElementById("waLink").href = url;
  form.hidden = true; document.getElementById("thanks").hidden = false;
  window.open(url, "_blank", "noopener");
});

// Init
setLang(new URLSearchParams(location.search).get("lang") === "en" ? "en" : "bn");
renderMap("groom");

// Reveal on scroll (content visible without JS)
if ("IntersectionObserver" in window && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const io = new IntersectionObserver(es => es.forEach(x => { if (x.isIntersecting) { x.target.classList.add("in"); io.unobserve(x.target); } }), { threshold: .15 });
  document.querySelectorAll(".ev, .ritual-grid figure, .card, .couple article").forEach(el => { el.classList.add("rv"); io.observe(el); });
}

// ===== Groom & bride portraits (links in CONFIG.photos; placeholder when empty or broken) =====
const svgURI = s => "data:image/svg+xml;charset=utf-8," + encodeURIComponent(s.replace(/\s+/g, " ").trim());
const PLACEHOLDERS = {
  groom: svgURI(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 300">
    <rect width="240" height="300" fill="#f6ecda"/><circle cx="120" cy="150" r="104" fill="#fbf5ea" stroke="#e8c77a" stroke-width="2"/>
    <path d="M36 300C36 238 76 216 120 216s84 22 84 84z" fill="#b3241b"/><rect x="106" y="182" width="28" height="42" fill="#b3241b"/>
    <ellipse cx="120" cy="152" rx="33" ry="39" fill="#b3241b"/>
    <path d="M120 30c10 24 26 42 32 68H88c6-26 22-44 32-68z" fill="#fbf5ea" stroke="#c4932f" stroke-width="3" stroke-linejoin="round"/>
    <path d="M101 80h38M108 62h24" stroke="#c4932f" stroke-width="2.5" stroke-linecap="round"/>
    <rect x="84" y="96" width="72" height="15" rx="7.5" fill="#e8c77a" stroke="#c4932f" stroke-width="2"/><circle cx="120" cy="27" r="6" fill="#c4932f"/>
  </svg>`),
  bride: svgURI(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 300">
    <rect width="240" height="300" fill="#f6ecda"/><circle cx="120" cy="150" r="104" fill="#fbf5ea" stroke="#e8c77a" stroke-width="2"/>
    <path d="M84 104C58 142 54 206 40 268l34 8c8-52 16-104 36-138z" fill="#8c1a13"/><path d="M156 104c26 38 30 102 44 164l-34 8c-8-52-16-104-36-138z" fill="#8c1a13"/>
    <path d="M44 300c0-62 34-84 76-84s76 22 76 84z" fill="#b3241b"/><rect x="106" y="182" width="28" height="42" fill="#b3241b"/>
    <ellipse cx="120" cy="154" rx="32" ry="38" fill="#b3241b"/>
    <path d="M120 20c12 26 32 36 36 70l2 22H82l2-22c4-34 24-44 36-70z" fill="#fbf5ea" stroke="#c4932f" stroke-width="3" stroke-linejoin="round"/>
    <circle cx="120" cy="70" r="9" fill="none" stroke="#c4932f" stroke-width="2.5"/><circle cx="120" cy="70" r="3" fill="#b3241b"/>
    <path d="M96 98h48" stroke="#c4932f" stroke-width="2.5" stroke-linecap="round"/><circle cx="120" cy="137" r="4.5" fill="#e8c77a"/>
  </svg>`)
};
function setPortrait(who) {
  const img = document.getElementById(who + "Photo"), frame = img.parentElement;
  const url = String((CONFIG.photos && CONFIG.photos[who]) || "").trim();
  const showPlaceholder = () => { img.onerror = null; img.src = PLACEHOLDERS[who]; img.alt = ""; frame.classList.add("is-placeholder"); };
  if (!url) return showPlaceholder();
  img.onerror = showPlaceholder;
  img.alt = img.dataset.alt || "";
  img.src = url;
}
["groom", "bride"].forEach(setPortrait);

// ===== Background music (song follows the selected language) =====
const intro = document.getElementById("intro"), dock = document.getElementById("music"), mBtn = document.getElementById("musicBtn");
const mTitle = document.getElementById("musicTitle"), mArtist = document.getElementById("musicArtist");
const audio = new Audio();
audio.preload = "none"; audio.loop = true; audio.volume = .7;
let playing = false, wantPlay = false, trackLang = null;
function setPlaying(p) { playing = p; mBtn.setAttribute("aria-pressed", p); dock.classList.toggle("on", p); }
function startAudio() {
  audio.play().then(() => setPlaying(true)).catch(e => { if (e.name !== "AbortError") setPlaying(false); });
}
function play() { wantPlay = true; startAudio(); }
function pause() { wantPlay = false; audio.pause(); setPlaying(false); }
function loadTrack() {
  const l = lang();
  if (l === trackLang) return;
  const t = CONFIG.music[l];
  trackLang = l;
  dock.classList.remove("err");
  audio.src = t.file;
  mTitle.textContent = t.title;
  mArtist.textContent = t.artist; mArtist.hidden = !t.artist;
  if (wantPlay) startAudio();           // already playing -> carry on with the new language's song
}
mBtn.addEventListener("click", () => playing ? pause() : play());
audio.addEventListener("pause", () => setPlaying(false));
audio.addEventListener("play", () => setPlaying(true));
audio.addEventListener("error", () => { dock.classList.add("err"); setPlaying(false); });
window.addEventListener("langchange", loadTrack);
loadTrack();
// Intro overlay (shown only when JS runs, so content is never locked)
intro.hidden = false; document.body.classList.add("locked");
function openInvite(withMusic) {
  intro.classList.add("gone"); document.body.classList.remove("locked");
  setTimeout(() => { intro.hidden = true; }, 700);
  dock.hidden = false;
  if (withMusic) play();
  setTimeout(flyArrow, 650);
}
document.getElementById("openInvite").addEventListener("click", () => openInvite(true));
document.getElementById("openQuiet").addEventListener("click", () => openInvite(false));

// Save-the-date calendar: Feb 2027, arrow flies in and lands on the 12th
const calGrid = document.getElementById("calGrid"), calEl = document.getElementById("cal"), arrow = document.getElementById("calArrow");
(function buildCal() {
  const dows = [["র","S"],["সো","M"],["ম","T"],["বু","W"],["বৃ","T"],["শু","F"],["শ","S"]];
  let html = dows.map(([b, e]) => `<span class="dow">${T(b, e)}</span>`).join("");
  const first = new Date(2027, 1, 1).getDay(); // Monday = 1
  for (let i = 0; i < first; i++) html += "<span></span>";
  for (let d = 1; d <= 28; d++) {
    const dow = (first + d - 1) % 7;
    html += `<span class="d${dow === 0 ? " sun" : ""}${d === 12 ? " wed" : ""}">${T(bnDigits(d), d)}</span>`;
  }
  calGrid.innerHTML = html;
})();
const wedCell = calGrid.querySelector(".wed");
const canPath = window.CSS && CSS.supports && CSS.supports("offset-path", 'path("M0 0 L1 1")');
const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
let arrowTimer;
function placeArrow() {
  const c = calEl.getBoundingClientRect(), w = wedCell.getBoundingClientRect();
  const tx = w.left - c.left + w.width * .82, ty = w.top - c.top + w.height * .2; // heart tip touches upper-right of the 12
  const sx = -c.left - 70, sy = c.height + 40;                                    // from off the left edge, below
  const cx = tx * .35, cy = -c.height * .55;                                      // high arc
  arrow.style.offsetPath = `path("M ${sx} ${sy} Q ${cx} ${cy} ${tx} ${ty}")`;
  return [tx, ty];
}
function flyArrow() {
  clearTimeout(arrowTimer);
  wedCell.classList.remove("hit");
  arrow.classList.remove("fly", "landed", "static");
  const [tx, ty] = placeArrow();
  if (!canPath || reduced) {
    arrow.classList.add("static");
    arrow.style.left = (tx - 19) + "px"; arrow.style.top = (ty - 26) + "px";
    wedCell.classList.add("hit"); return;
  }
  void arrow.offsetWidth;
  arrow.classList.add("fly");
  arrowTimer = setTimeout(() => { arrow.classList.replace("fly", "landed"); wedCell.classList.add("hit"); }, 1600);
}
calEl.addEventListener("click", flyArrow);
addEventListener("resize", () => { if (arrow.classList.contains("landed") || arrow.classList.contains("static")) placeArrow(); });
if (intro.hidden) setTimeout(flyArrow, 400);
