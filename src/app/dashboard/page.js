"use client";

import Link from "next/link";
import { useMemo, useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import dynamic from "next/dynamic";
import { Activity, ArrowLeft, ArrowRight, ArrowUpRight, Bell, Boxes, CalendarDays, ChevronDown, CircleHelp, Factory, FileText, LayoutDashboard, Layers3, Map, MapPin, Maximize2, Menu, Minus, Plus, Recycle, Search, ShieldCheck, Sparkles, Truck, Users, X } from "lucide-react";

gsap.registerPlugin(useGSAP);
const ThreeSceneMap = dynamic(() => import("./ThreeSceneMap"), { ssr: false });

const vehicles = [
  { id: "TR-014", driver: "Aziz R.", route: "Yunusobod · 04", status: "Marshrutda", statusType: "green", progress: 76, x: 286, y: 155, color: "#c9e765" },
  { id: "TR-021", driver: "Dilshod K.", route: "Mirzo Ulug‘bek · 02", status: "Marshrutda", statusType: "green", progress: 58, x: 635, y: 294, color: "#b5d770" },
  { id: "TR-008", driver: "Javohir S.", route: "Shayxontohur · 07", status: "Kechikmoqda", statusType: "amber", progress: 42, x: 419, y: 423, color: "#e6b963" },
  { id: "TR-032", driver: "Bekzod M.", route: "Chilonzor · 01", status: "Marshrutda", statusType: "green", progress: 91, x: 772, y: 166, color: "#c9e765" },
];

const points = [
  { id: "P-048", name: "Yunusobod yig‘ish nuqtasi", type: "Yig‘ish nuqtasi", x: 217, y: 280, status: "Xizmat ko‘rsatildi", icon: "bin" },
  { id: "P-112", name: "Mirzo Ulug‘bek konteyneri", type: "Konteyner", x: 711, y: 384, status: "To‘lish darajasi 82%", icon: "bin" },
  { id: "F-01", name: "Saralash majmuasi", type: "Qayta ishlash markazi", x: 478, y: 256, status: "Faol", icon: "facility" },
  { id: "P-083", name: "Chilonzor yig‘ish nuqtasi", type: "Yig‘ish nuqtasi", x: 803, y: 468, status: "Xizmat kutilmoqda", icon: "bin" },
];

const nav = [
  { label: "Umumiy ko‘rinish", icon: LayoutDashboard },
  { label: "Jonli xarita", icon: Map },
  { label: "Transport", icon: Truck },
  { label: "Xodimlar", icon: Users },
  { label: "Yig‘ish nuqtalari", icon: Boxes },
  { label: "Qayta ishlash", icon: Factory },
  { label: "Tahlil", icon: Activity },
  { label: "AI yordamchi", icon: Sparkles },
];

const buildings = Array.from({ length: 67 }, (_, i) => {
  const col = i % 11;
  const row = Math.floor(i / 11);
  const x = 48 + col * 82 + ((row * 31 + col * 9) % 19);
  const y = 40 + row * 84 + ((col * 23 + row * 7) % 18);
  return { x, y, w: 25 + ((i * 7) % 24), h: 18 + ((i * 11) % 16), z: 5 + ((i * 13) % 13), tone: i % 7 };
}).filter((b) => !(b.x > 370 && b.x < 595 && b.y > 175 && b.y < 360) && !(b.x > 80 && b.x < 280 && b.y > 370 && b.y < 530));

function Building({ b }) {
  const lift = b.z;
  const roof = [b.x, b.y - lift, b.x + b.w, b.y - lift, b.x + b.w, b.y + b.h - lift, b.x, b.y + b.h - lift].join(" ");
  const side = [b.x + b.w, b.y - lift, b.x + b.w + lift * .34, b.y - lift * .65, b.x + b.w + lift * .34, b.y + b.h - lift * .65, b.x + b.w, b.y + b.h - lift].join(" ");
  const front = [b.x, b.y + b.h - lift, b.x + b.w, b.y + b.h - lift, b.x + b.w + lift * .34, b.y + b.h - lift * .65, b.x + lift * .34, b.y + b.h - lift * .65].join(" ");
  const roofs = ["#d4dacf", "#e3dfd3", "#c7d4c3", "#d8d4c6", "#e6e7db", "#c9d6ca", "#d6d9d0"];
  return <g opacity=".92"><polygon points={side} fill="#aeb8ab" /><polygon points={front} fill="#b7c1b6" /><polygon points={roof} fill={roofs[b.tone]} stroke="#b4bfb2" strokeWidth=".7" /></g>;
}

function OperationsMap({ layers, selected, onSelect, zoom, setZoom, tilted }) {
  const [webglReady, setWebglReady] = useState(false);
  const selectedVehicle = vehicles.find(v => v.id === selected);
  const selectedPoint = points.find(p => p.id === selected);
  const selectedData = selectedVehicle || selectedPoint;
  return <div className="map-frame">
    <div className="map-canvas" style={{ transform: webglReady ? "none" : tilted ? `perspective(950px) rotateX(16deg) scale(${zoom * 1.08})` : `scale(${zoom})` }}>
      {!webglReady && <svg viewBox="0 0 960 580" role="img" aria-label="Toshkent hududlarining tasviriy xaritasi, transport va yig‘ish nuqtalari" preserveAspectRatio="xMidYMid slice">
        <rect width="960" height="580" fill="#e8ede4" />
        <path d="M0 70L960 20M0 224L960 177M0 390L960 345M0 558L960 520M87 0L44 580M270 0L246 580M457 0L437 580M656 0L632 580M833 0L807 580" stroke="#d8dfd5" strokeWidth="34" fill="none" />
        <path d="M0 70L960 20M0 224L960 177M0 390L960 345M0 558L960 520M87 0L44 580M270 0L246 580M457 0L437 580M656 0L632 580M833 0L807 580" stroke="#f7f6ed" strokeWidth="23" fill="none" />
        <path d="M-35 472C153 419 275 498 417 515S725 418 1010 451" stroke="#cfdfde" strokeWidth="48" fill="none" />
        <path d="M-35 472C153 419 275 498 417 515S725 418 1010 451" stroke="#afcfcc" strokeWidth="27" fill="none" />
        <path d="M89 385Q174 360 267 392L251 522Q142 545 80 505Z" fill="#cfdfc4" />
        <path d="M378 191Q476 163 570 190L589 334Q475 364 365 330Z" fill="#c8dcc0" />
        <path d="M866 4L960 0V150L858 156Z" fill="#d2dfc4" />
        <g opacity=".6" fill="#8baa83">{Array.from({length: 56}, (_,i) => <circle key={i} cx={103 + (i * 43) % 151} cy={406 + (i * 29) % 95} r={2.5 + i % 3} />)}{Array.from({length: 60}, (_,i) => <circle key={`p${i}`} cx={398 + (i * 37) % 166} cy={211 + (i * 23) % 109} r={2.5 + i % 4} />)}</g>
        <g>{buildings.map((b,i) => <Building b={b} key={i} />)}</g>
        <path d="M383 250L491 210L548 241L572 299L479 335L391 300Z" fill="#819e7d" stroke="#789472" strokeWidth="4" />
        <path d="M397 246L488 214L535 243L482 273Z" fill="#d6e1d1" /><path d="M482 273L535 243L559 291L482 319Z" fill="#aac1a3" /><path d="M397 246L482 273L482 319L397 291Z" fill="#b5caaa" />
        <path d="M431 265L479 247L512 264L462 283Z" fill="#eef2e7" />
        <text x="483" y="371" className="map-district-label" textAnchor="middle">SARALASH MARKAZI</text>
        <text x="145" y="132" className="map-district-label">YUNUSOBOD</text><text x="677" y="82" className="map-district-label">MIRZO ULUG‘BEK</text><text x="702" y="557" className="map-district-label">CHILONZOR</text>
        {layers.routes && <g fill="none" strokeLinecap="round" strokeLinejoin="round"><path className="route-line" d="M286 155L303 193L355 209L421 204L478 256L555 273L635 294L711 384" stroke="#719a45" strokeWidth="5" strokeDasharray="9 8" /><path className="route-line" d="M419 423L375 386L303 402L217 280L286 155" stroke="#d2a24e" strokeWidth="5" strokeDasharray="9 8" /><path className="route-line" d="M772 166L724 203L635 294L558 290L478 256" stroke="#7a9ab6" strokeWidth="5" strokeDasharray="9 8" /></g>}
        {layers.points && points.map(p => <g key={p.id} className={`map-marker ${selected === p.id ? "is-selected" : ""}`} role="button" tabIndex="0" aria-label={p.name} onClick={() => onSelect(p.id)} onKeyDown={e => (e.key === "Enter" || e.key === " ") && onSelect(p.id)} transform={`translate(${p.x} ${p.y})`}><circle r="23" fill={p.icon === "facility" ? "#17392e" : "#ffffff"} stroke={p.icon === "facility" ? "#d7f47f" : "#a6c472"} strokeWidth="3" /><circle r="30" fill="none" stroke="#8eae74" opacity=".35" />{p.icon === "facility" ? <path d="M0 -11L2 -3L10 0L2 3L0 11L-2 3L-10 0L-2 -3Z" fill="#d7f47f" /> : <g fill="none" stroke="#456d41" strokeWidth="2" strokeLinejoin="round"><rect x="-9" y="-7" width="18" height="15" rx="2" /><path d="M-5 -2H5M-5 3H5" /></g>}</g>)}
        {layers.vehicles && vehicles.map(v => <g key={v.id} className={`map-marker truck-marker ${selected === v.id ? "is-selected" : ""}`} role="button" tabIndex="0" aria-label={`${v.id} transporti`} onClick={() => onSelect(v.id)} onKeyDown={e => (e.key === "Enter" || e.key === " ") && onSelect(v.id)} transform={`translate(${v.x} ${v.y})`}><circle r="28" fill="#254636" opacity=".16" /><rect x="-20" y="-13" width="40" height="27" rx="8" fill="#173e30" stroke={v.color} strokeWidth="2.5" /><rect x="-13" y="-6" width="17" height="11" rx="2" fill={v.color} /><rect x="7" y="-5" width="7" height="10" rx="2" fill="#a4c6b4" /><circle cx="-10" cy="15" r="3" fill="#173e30" /><circle cx="12" cy="15" r="3" fill="#173e30" /></g>)}
      </svg>}
      <ThreeSceneMap buildings={buildings} vehicles={vehicles} points={points} layers={layers} selected={selected} tilted={tilted} zoom={zoom} setZoom={setZoom} onSelect={onSelect} onReady={setWebglReady} />
    </div>
    <div className="map-compass"><span>N</span><span>↗</span></div>
    <div className="map-zoom"><button type="button" onClick={() => setZoom(Math.min(1.6, +(zoom + .15).toFixed(2)))} aria-label="Xaritani yaqinlashtirish"><Plus size={17} /></button><span>{Math.round(zoom * 100)}%</span><button type="button" onClick={() => setZoom(Math.max(1, +(zoom - .15).toFixed(2)))} aria-label="Xaritani uzoqlashtirish"><Minus size={17} /></button></div>
    <div className="map-legend"><span><i className="legend-dot green" /> Transport</span><span><i className="legend-dot mint" /> Yig‘ish nuqtasi</span><span><i className="legend-line" /> Marshrut</span></div>
    {selectedData && <div className="map-detail"><button type="button" className="map-detail-close" onClick={() => onSelect(null)} aria-label="Tafsilotni yopish"><X size={14} /></button><span className="map-detail-label">{selectedVehicle ? "TRANSPORT" : selectedPoint.type.toUpperCase()}</span><strong>{selectedVehicle ? selectedVehicle.id : selectedPoint.name}</strong><p>{selectedVehicle ? `${selectedVehicle.route} · ${selectedVehicle.status}` : selectedPoint.status}</p><span className="map-detail-bottom"><span className="live-pulse" /> Demo holat</span></div>}
  </div>;
}

function TrendChart() {
  const values = [49, 56, 53, 64, 61, 70, 65, 77, 72, 81, 78, 92, 87, 93];
  const pointsString = values.map((v, i) => `${i * 28},${100-v}`).join(" ");
  return <div className="trend-chart"><svg viewBox="0 0 364 108" preserveAspectRatio="none" aria-label="Yig‘ish samaradorligi o‘sish grafigi" role="img"><path d="M0 85H364M0 50H364M0 15H364" stroke="#e8ece5" strokeWidth="1" strokeDasharray="3 5" /><polyline points={pointsString} fill="none" stroke="#78a443" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" /><path d={`M${pointsString.replaceAll(" "," L")} L364 108 L0 108Z`} fill="url(#chartGradient)" opacity=".35" /><defs><linearGradient id="chartGradient" x1="0" x2="0" y1="0" y2="1"><stop stopColor="#a8ce72" /><stop offset="1" stopColor="#fff" /></linearGradient></defs></svg><div><span>01 DEK</span><span>03 DEK</span><span>05 DEK</span></div></div>;
}

function FocusPanel({ activeTab, onSelect }) {
  const [documentName, setDocumentName] = useState("");
  if (activeTab === "Xodimlar") return <section className="dashboard-panel focus-panel"><div className="panel-header"><div><h2>Maydondagi jamoalar</h2><p>Hududlar bo‘yicha navbatchilik · namuna</p></div><Users size={19} /></div><div className="focus-list">{[["AK","Aziz Karimov","Yunusobod · 04","Transport haydovchisi"],["DM","Dilnoza M.","Mirzo Ulug‘bek · 02","Hudud nazoratchisi"],["JS","Javohir S.","Shayxontohur · 07","Transport haydovchisi"],["BM","Bekzod M.","Chilonzor · 01","Guruh rahbari"]].map(([initials,name,area,role])=><div className="focus-row" key={initials}><span className="focus-avatar">{initials}</span><div><strong>{name}</strong><span>{role}</span></div><small>{area}</small></div>)}</div><div className="focus-summary"><span className="live-pulse" /> 86 xodim navbatchilikda</div></section>;
  if (activeTab === "Yig‘ish nuqtalari") return <section className="dashboard-panel focus-panel"><div className="panel-header"><div><h2>Yig‘ish nuqtalari</h2><p>Xaritadagi namunaviy joylar</p></div><Boxes size={19} /></div><div className="focus-list">{points.map(p=><button type="button" className="focus-row" key={p.id} onClick={()=>onSelect(p.id)}><span className="focus-avatar"><MapPin size={16}/></span><div><strong>{p.name}</strong><span>{p.type}</span></div><small>{p.status}</small></button>)}</div><div className="focus-summary"><span className="live-pulse" /> Xarita nuqtasini tanlang</div></section>;
  if (activeTab === "Qayta ishlash") return <section className="dashboard-panel focus-panel"><div className="panel-header"><div><h2>Saralash oqimi</h2><p>Bugungi materiallar · namuna</p></div><Factory size={19} /></div><div className="focus-materials"><div><span>Plastik</span><strong>42.8 t</strong></div><div><span>Qog‘oz</span><strong>31.2 t</strong></div><div><span>Metall</span><strong>18.6 t</strong></div><div><span>Shisha</span><strong>14.7 t</strong></div></div><div className="output-products"><strong>Yangi mahsulot yo‘nalishlari</strong><span>Qayta ishlangan granulalar · qadoq xomashyosi</span></div><button type="button" className="focus-action" onClick={()=>onSelect("F-01")}>Majmuani xaritada ko‘rish <ArrowUpRight size={15}/></button></section>;
  if (activeTab === "Tahlil") return <section className="dashboard-panel focus-panel"><div className="panel-header"><div><h2>Tezkor tahlil</h2><p>Haftalik demo ko‘rsatkichlari</p></div><Activity size={19} /></div><div className="focus-metrics"><div><strong>94.2%</strong><span>Marshrut bajarilishi</span></div><div><strong>1 248</strong><span>Yig‘ish nuqtalari</span></div><div><strong>128.4 t</strong><span>Bugungi yig‘im</span></div></div><div className="focus-summary"><span className="live-pulse" /> Hisobot ma’lumotlari tasviriy</div></section>;
  if (activeTab === "AI yordamchi") return <section className="dashboard-panel focus-panel ai-focus"><div className="panel-header"><div><h2>AI yordamchi</h2><p>Operatsion tavsiya · konsept</p></div><Sparkles size={19} /></div><div className="ai-message"><span className="focus-avatar"><Sparkles size={17}/></span><p>TR-008 marshrutida kechikish bor. Yaqin transportga navbatdagi nuqtani o‘tkazishni ko‘rib chiqing.</p></div><button type="button" className="focus-action" onClick={()=>onSelect("TR-008")}>TR-008 ni xaritada ko‘rish <ArrowUpRight size={15}/></button><label className="doc-upload"><FileText size={18}/><span><strong>Hujjat tahlili</strong><small>{documentName || "PDF yoki DOCX faylini tanlang"}</small></span><input type="file" accept=".pdf,.doc,.docx" onChange={e=>setDocumentName(e.target.files?.[0]?.name || "")}/></label><p className="ai-disclaimer">Fayl tanlash demo. AI tahlil xizmati ulanmagan.</p></section>;
  return null;
}

export default function Dashboard() {
  const root = useRef(null);
  const [activeTab, setActiveTab] = useState("Umumiy ko‘rinish");
  const [layers, setLayers] = useState({ routes: true, vehicles: true, points: true });
  const [selected, setSelected] = useState(null);
  const [zoom, setZoom] = useState(1);
  const [tilted, setTilted] = useState(true);
  const [query, setQuery] = useState("");
  const [mobileMenu, setMobileMenu] = useState(false);
  const [notice, setNotice] = useState(false);
  const visibleVehicles = useMemo(() => vehicles.filter(v => `${v.id} ${v.driver} ${v.route}`.toLowerCase().includes(query.toLowerCase())), [query]);

  useGSAP(() => { const mm = gsap.matchMedia(); mm.add("(prefers-reduced-motion: no-preference)", () => { gsap.to(".route-line", { strokeDashoffset: -34, duration: 2.5, ease: "none", repeat: -1 }); }); return () => mm.revert(); }, { scope: root });

  const selectNav = (label) => { setActiveTab(label); setMobileMenu(false); if (label === "Transport") setLayers(s => ({...s, vehicles: true})); if (label === "Yig‘ish nuqtalari") setLayers(s => ({...s, points: true})); document.querySelector(".dashboard-main")?.scrollTo({top: 0, behavior: "smooth"}); };
  const toggleLayer = (name) => setLayers(s => ({ ...s, [name]: !s[name] }));

  return <div ref={root} className="dashboard-shell">
    <aside className={`dashboard-sidebar ${mobileMenu ? "open" : ""}`}><div className="sidebar-top"><Link href="/" className="brand dashboard-brand"><span className="brand-mark"><Recycle size={19} strokeWidth={2.5} /></span><span>aylana<span className="brand-dot">.</span></span></Link><span className="sidebar-app-tag">OPERATSIYALAR</span></div><div className="sidebar-section-caption">ISH MAYDONI</div><nav className="sidebar-nav" aria-label="Dashboard navigatsiyasi">{nav.map(({label, icon: Icon}) => <button key={label} type="button" className={activeTab === label ? "active" : ""} onClick={() => selectNav(label)}><Icon size={18} strokeWidth={1.9} /><span>{label}</span>{label === "AI yordamchi" && <span className="nav-new">NEW</span>}</button>)}</nav><div className="sidebar-bottom"><div className="sidebar-help"><div className="sidebar-help-icon"><CircleHelp size={18} /></div><strong>Platforma bo‘ylab sayohat</strong><p>Demo imkoniyatlarini bir ekranda ko‘ring.</p><button type="button" onClick={() => {setActiveTab("Umumiy ko‘rinish"); setSelected("TR-014"); setMobileMenu(false);}}>Boshlash <ArrowUpRight size={14} /></button></div><div className="sidebar-user"><div className="user-avatar">AD</div><div><strong>Demo Admin</strong><span>Ko‘rish rejimi</span></div><ChevronDown size={16} /></div></div></aside>
    <main className="dashboard-main"><header className="dashboard-topbar"><div className="dashboard-breadcrumb"><button type="button" className="mobile-menu-button" onClick={() => setMobileMenu(!mobileMenu)} aria-label="Menyuni ochish"><Menu size={21} /></button><span>Platforma</span><span className="breadcrumb-separator">/</span><strong>{activeTab}</strong></div><div className="dashboard-top-actions"><span className="demo-tag"><span className="live-pulse" /> DEMO MA’LUMOT</span><button type="button" className="top-icon-button" aria-label="Bildirishnomalar" onClick={() => setNotice(!notice)}><Bell size={19} /><i /></button><div className="top-avatar">AD</div></div>{notice && <div className="notice-popover"><strong>Bildirishnomalar</strong><p>Bu demo rejimi. Jonli xabarlar ulanmagan.</p><button type="button" onClick={() => setNotice(false)}>Tushunarli</button></div>}</header>
      <div className="dashboard-content"><div className="dashboard-heading"><div><div className="dashboard-heading-top"><span className="heading-dot" /> OPERATSION MARKAZ <span className="heading-rule" /></div><h1>{activeTab}</h1><p>Shahar bo‘ylab jarayonlar bir qarashda. Barcha ko‘rsatkichlar namuna ma’lumot.</p></div><div className="heading-actions"><span className="date-chip"><CalendarDays size={16} /> 5-dekabr, 2026</span><Link href="/" className="home-return"><ArrowLeft size={16} /> Saytga qaytish</Link></div></div>
      <section className="kpi-grid" aria-label="Asosiy ko‘rsatkichlar"><div className="dashboard-kpi"><div><span>Bugungi yig‘im</span><Recycle size={20} /></div><strong>128.4 <small>t</small></strong><p><span className="kpi-up">↗ 12.8%</span> kechagi kunga nisbatan</p></div><div className="dashboard-kpi"><div><span>Faol transport</span><Truck size={21} /></div><strong>24 <small>/ 28</small></strong><p><span className="kpi-status"><i /> Marshrutda</span> · 4 ta bazada</p></div><div className="dashboard-kpi"><div><span>Yig‘ish nuqtalari</span><MapPin size={21} /></div><strong>1 248</strong><p><span className="kpi-up">94.2%</span> xizmat ko‘rsatildi</p></div><div className="dashboard-kpi"><div><span>Navbatchi jamoa</span><Users size={21} /></div><strong>86 <small>kishi</small></strong><p><span className="kpi-up">↗ 6 ta</span> jamoa maydonda</p></div></section>

      <div className="dashboard-primary-grid"><section className="dashboard-panel map-panel"><div className="panel-header"><div><div className="panel-title-row"><h2>Jonli operatsion xarita</h2><span className="live-label"><span className="live-pulse" /> DEMO</span></div><p>Transport, marshrut va yig‘ish nuqtalarining 3D ko‘rinishi</p></div><button type="button" className="panel-icon-button" onClick={() => setZoom(1)} aria-label="Xarita masshtabini tiklash"><Maximize2 size={18} /></button></div><div className="map-toolbar"><div className="map-toolbar-label"><Layers3 size={16} /> Qatlamlar</div><button type="button" aria-pressed={layers.routes} className={layers.routes ? "active" : ""} onClick={() => toggleLayer("routes")}>Marshrutlar</button><button type="button" aria-pressed={layers.vehicles} className={layers.vehicles ? "active" : ""} onClick={() => toggleLayer("vehicles")}>Transport</button><button type="button" aria-pressed={layers.points} className={layers.points ? "active" : ""} onClick={() => toggleLayer("points")}>Nuqtalar</button><button type="button" aria-pressed={tilted} className={tilted ? "active" : ""} onClick={() => setTilted(!tilted)}>{tilted ? "3D" : "2D"}</button></div><OperationsMap layers={layers} selected={selected} onSelect={setSelected} zoom={zoom} setZoom={setZoom} tilted={tilted} /></section>
      {["Xodimlar","Yig‘ish nuqtalari","Qayta ishlash","Tahlil","AI yordamchi"].includes(activeTab) ? <FocusPanel activeTab={activeTab} onSelect={setSelected} /> : <section className="dashboard-panel fleet-panel"><div className="panel-header"><div><h2>Transport holati</h2><p>Hozirgi marshrutlar · namuna</p></div><span className="fleet-count">{visibleVehicles.length} ta</span></div><label className="fleet-search"><Search size={17} /><input value={query} onChange={e => setQuery(e.target.value)} placeholder="Transport yoki marshrut qidirish" aria-label="Transport qidirish" /></label><div className="fleet-list">{visibleVehicles.length ? visibleVehicles.map(v => <button type="button" className={`fleet-row ${selected === v.id ? "selected" : ""}`} key={v.id} onClick={() => {setSelected(v.id); setLayers(s => ({...s, vehicles: true}));}}><span className="fleet-row-icon"><Truck size={20} /></span><span className="fleet-row-main"><strong>{v.id} <small>{v.driver}</small></strong><span>{v.route}</span><span className="fleet-progress"><i style={{width:`${v.progress}%`}} /></span></span><span className="fleet-row-meta"><span className={v.statusType}>{v.status}</span><b>{v.progress}%</b></span></button>) : <div className="fleet-empty">Mos transport topilmadi.</div>}</div><div className="fleet-footer"><span>24 ta transport faol</span><button type="button" onClick={() => selectNav("Transport")}>Barchasini ko‘rish <ArrowRight size={15} /></button></div></section>}</div>

      <div className="dashboard-bottom-grid"><section className="dashboard-panel analytics-panel"><div className="panel-header"><div><h2>Yig‘ish samaradorligi</h2><p>So‘nggi kunlardagi namuna dinamikasi</p></div><span className="chart-period">7 kun <ChevronDown size={14} /></span></div><div className="analytics-number"><strong>94.2%</strong><span><ArrowUpRight size={15} /> +5.4%</span></div><TrendChart /></section><section className="dashboard-panel processing-panel"><div className="panel-header"><div><h2>Material oqimi</h2><p>Bugungi qayta ishlash holati</p></div><Factory size={19} /></div><div className="material-row"><span>Plastik</span><strong>42.8 t</strong><div><i style={{width:"78%", background:"#8eb95a"}} /></div></div><div className="material-row"><span>Qog‘oz</span><strong>31.2 t</strong><div><i style={{width:"61%", background:"#b6ca76"}} /></div></div><div className="material-row"><span>Metall</span><strong>18.6 t</strong><div><i style={{width:"44%", background:"#c7a46d"}} /></div></div><div className="material-foot">Saralash majmuasi faol <span><ShieldCheck size={15} /> Tizim barqaror</span></div></section><section className="dashboard-panel insight-panel"><div className="insight-icon"><Sparkles size={20} /></div><span>AI TAHLIL · KONSEPT</span><h2>Keyingi eng yaxshi harakat</h2><p>TR-008 transporti marshrutda kechikmoqda. Keyingi yig‘ish nuqtasini TR-021 ga o‘tkazish jarayonni tezlashtirishi mumkin.</p><button type="button" onClick={() => {setSelected("TR-008"); setActiveTab("Jonli xarita"); window.scrollTo({top:0,behavior:"smooth"});}}>Xaritada ko‘rish <ArrowUpRight size={16} /></button><div className="insight-decoration" aria-hidden="true"><Sparkles size={95} strokeWidth={.6} /></div></section></div>
      <div className="dashboard-footnote"><span>AYLANA PLATFORMASI / FRONTEND DEMO</span><span>Ma’lumotlar, xarita va AI tavsiyasi tasviriy namunadir.</span></div></div>
    </main>{mobileMenu && <button className="sidebar-backdrop" type="button" aria-label="Menyuni yopish" onClick={() => setMobileMenu(false)} />}
  </div>;
}
