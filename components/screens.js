"use client";
import { useState } from "react";

/* Demo screens with sample content. They illustrate each app; they are not its real UI. */

function Horseoss({ lang, name }) {
  const t = {
    en: { find: "Find a service", tabs: ["Vets", "Stables", "Transport"], chart: "Bookings this week", near: "Near you",
      rows: [["Dr. Amal, equine vet", "Vaccination clinic"], ["Green Hill Stables", "6 boxes free"], ["Desert Line", "Two-horse trailer"]], ask: "Book", done: "Booked" },
    ar: { find: "ابحث عن خدمة", tabs: ["أطباء", "إسطبلات", "نقل"], chart: "حجوزات هذا الأسبوع", near: "بالقرب منك",
      rows: [["د. أمل، طبيبة خيول", "عيادة تطعيم"], ["إسطبلات التل الأخضر", "٦ أماكن متاحة"], ["خط الصحراء", "مقطورة لحصانين"]], ask: "احجز", done: "تم الحجز" },
  }[lang];
  const sets = [[40, 65, 50, 80, 58, 92, 70], [70, 45, 88, 60, 75, 52, 95], [30, 52, 38, 66, 90, 72, 48]];
  const [tab, setTab] = useState(0);
  const [booked, setBooked] = useState({});
  return (
    <>
      <h4>{name}</h4>
      <div className="field">{t.find}</div>
      <div className="tabs">
        {t.tabs.map((x, i) => <button type="button" key={x} aria-pressed={tab === i} onClick={() => setTab(i)}>{x}</button>)}
      </div>
      <div className="panel">
        <b>{t.chart}</b>
        <div className="bars">{sets[tab].map((h, i) => <i key={i} style={{ height: `${h}%` }} />)}</div>
      </div>
      <div className="row">
        <svg viewBox="0 0 40 40" className="thumb" aria-hidden="true">
          <path d="M11 32C5 22 7 7 20 7s15 15 9 25" fill="none" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
        </svg>
        <p><b>{t.rows[tab][0]}</b><span>{t.rows[tab][1]}</span></p>
        <button type="button" className="mini" aria-pressed={!!booked[tab]} onClick={() => setBooked({ ...booked, [tab]: !booked[tab] })}>
          {booked[tab] ? t.done : t.ask}
        </button>
      </div>
    </>
  );
}

function Safrh({ lang, name }) {
  const t = {
    en: { trip: "Desert camp, 2 nights", place: "Transfers, meals and guide included", guests: "Guests", price: "SAR", book: "Book this trip", done: "Trip confirmed", undo: "Change booking" },
    ar: { trip: "مخيم صحراوي، ليلتان", place: "يشمل النقل والوجبات والمرشد", guests: "الضيوف", price: "ر.س", book: "احجز الرحلة", done: "تم تأكيد الرحلة", undo: "تغيير الحجز" },
  }[lang];
  const n = (x) => x.toLocaleString(lang === "ar" ? "ar-SA" : "en-US");
  const [guests, setGuests] = useState(2);
  const [done, setDone] = useState(false);
  return (
    <>
      <h4>{name}</h4>
      <svg viewBox="0 0 240 170" className="scene" aria-hidden="true" preserveAspectRatio="xMidYMid slice">
        <rect width="240" height="170" fill="#f7b267" /><circle cx="172" cy="62" r="24" fill="#fff1c9" />
        <path d="M0 112c50-34 92-22 130 0s70 12 110-14v72H0z" fill="#e07a4b" />
        <path d="M0 142c60-28 110 6 150-6s60-20 90-10v44H0z" fill="#b8502f" />
        <path d="M56 138l22-32 22 32z" fill="#fff8e6" /><path d="M78 106l22 32H86z" fill="#d9c7a0" />
      </svg>
      <p className="title"><b>{t.trip}</b><span>{t.place}</span></p>
      <div className="row plain">
        <p><b>{t.guests}</b></p>
        <div className="step">
          <button type="button" aria-label="Fewer guests" disabled={done || guests < 2} onClick={() => setGuests(guests - 1)}>−</button>
          <output>{n(guests)}</output>
          <button type="button" aria-label="More guests" disabled={done || guests > 7} onClick={() => setGuests(guests + 1)}>+</button>
        </div>
      </div>
      <div className="row plain total"><p><b>{t.price} {n(guests * 450)}</b></p></div>
      {done && <p className="ok" role="status">{t.done}</p>}
      <button type="button" className={done ? "cta quiet" : "cta"} onClick={() => setDone(!done)}>{done ? t.undo : t.book}</button>
    </>
  );
}

function Nadena({ lang, name }) {
  const t = {
    en: { day: "Leg day", of: "done", moves: [["Squats", "4 sets of 10"], ["Lunges", "3 sets of 12"], ["Leg press", "4 sets of 8"], ["Calf raises", "3 sets of 15"]] },
    ar: { day: "يوم الأرجل", of: "مكتمل", moves: [["سكوات", "٤ مجموعات × ١٠"], ["لانجز", "٣ مجموعات × ١٢"], ["ضغط الأرجل", "٤ مجموعات × ٨"], ["رفع السمانة", "٣ مجموعات × ١٥"]] },
  }[lang];
  const [done, setDone] = useState([true, true, false, false]);
  const pct = done.filter(Boolean).length / done.length;
  return (
    <>
      <h4>{name}</h4>
      <div className="ring">
        <svg viewBox="0 0 120 120" aria-hidden="true">
          <circle cx="60" cy="60" r="50" className="ring-bg" />
          <circle cx="60" cy="60" r="50" className="ring-fg" pathLength="1" style={{ strokeDashoffset: 1 - pct }} />
        </svg>
        <p><b>{(pct).toLocaleString(lang === "ar" ? "ar-SA" : "en-US", { style: "percent" })}</b><span>{t.of}</span></p>
      </div>
      <p className="title"><b>{t.day}</b></p>
      {t.moves.map(([a, b], i) => (
        <button type="button" key={i} className="check" aria-pressed={done[i]} onClick={() => setDone(done.map((d, j) => (j === i ? !d : d)))}>
          <i aria-hidden="true" /><span><b>{a}</b>{b}</span>
        </button>
      ))}
    </>
  );
}

const pieces = [
  <g key="s"><path d="M14 40V28q0-8 8-8h56q8 0 8 8v12" fill="#d98a5b" /><rect x="8" y="36" width="84" height="22" rx="7" fill="#c06f42" /><path d="M18 58v8M82 58v8" stroke="#5a3a28" strokeWidth="4" /></g>,
  <g key="c"><rect x="32" y="12" width="36" height="32" rx="8" fill="#4d8fb8" /><rect x="26" y="40" width="48" height="12" rx="5" fill="#3a7298" /><path d="M32 52l-5 18M68 52l5 18" stroke="#5a3a28" strokeWidth="4" /></g>,
  <g key="l"><path d="M36 10h28l10 24H26z" fill="#f0c351" /><path d="M50 34v32M36 68h28" stroke="#5a3a28" strokeWidth="4" /></g>,
  <g key="t"><rect x="12" y="28" width="76" height="8" rx="3" fill="#a5744d" /><path d="M20 36v32M80 36v32M20 54h60" stroke="#7b5233" strokeWidth="5" /></g>,
];
function Ufurno({ lang, name }) {
  const t = {
    en: { find: "Search furniture", items: ["Sofa", "Armchair", "Floor lamp", "Desk"], saved: "saved", sell: "Sell yours", save: "Save" },
    ar: { find: "ابحث عن أثاث", items: ["أريكة", "كرسي", "مصباح أرضي", "مكتب"], saved: "محفوظة", sell: "بع أثاثك", save: "احفظ" },
  }[lang];
  const n = (x) => x.toLocaleString(lang === "ar" ? "ar-SA" : "en-US");
  const [saved, setSaved] = useState([false, true, false, false]);
  return (
    <>
      <h4>{name}</h4>
      <div className="field">{t.find}</div>
      <div className="grid">
        {t.items.map((x, i) => (
          <button type="button" key={i} className="piece" aria-pressed={saved[i]} aria-label={`${t.save}: ${x}`} onClick={() => setSaved(saved.map((s, j) => (j === i ? !s : s)))}>
            <svg viewBox="0 0 100 78" aria-hidden="true">{pieces[i]}</svg>
            <svg viewBox="0 0 24 24" className="heart" aria-hidden="true"><path d="M12 20S4 15 4 9.200A4.200 4.200 0 0 1 12 7a4.200 4.200 0 0 1 8 2.200C20 15 12 20 12 20z" /></svg>
            <b>{x}</b>
          </button>
        ))}
      </div>
      <div className="row plain"><p><b>{n(saved.filter(Boolean).length)} {t.saved}</b></p><span className="mini">{t.sell}</span></div>
    </>
  );
}

export const screens = { horseoss: Horseoss, safrh: Safrh, nadena: Nadena, ufurno: Ufurno };
