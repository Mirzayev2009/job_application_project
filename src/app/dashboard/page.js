"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import dynamic from "next/dynamic";
import { Activity, ArrowLeft, ArrowRight, ArrowUpRight, Bell, Boxes, CalendarDays, ChevronDown, CircleHelp, Factory, LayoutDashboard, Layers3, Map, MapPin, Maximize2, Menu, Minus, Plus, Recycle, RotateCcw, RotateCw, Search, Sparkles, Truck, Users, X } from "lucide-react";
import DashboardModules from "./DashboardModules";
import DemoControls from "./DemoControls";
import DashboardInsights from "./DashboardInsights";
import { buildDemoSnapshot, formatCount } from "./demo-data";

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

const emptyActions = () => ({ rerouted: [], assigned: [], dispatched: [], batchStages: {} });

const sectionSlugs = {
  "Umumiy ko‘rinish": "",
  "Jonli xarita": "xarita",
  "Transport": "transport",
  "Xodimlar": "xodimlar",
  "Yig‘ish nuqtalari": "nuqtalar",
  "Qayta ishlash": "qayta-ishlash",
  "Tahlil": "tahlil",
  "AI yordamchi": "ai-yordamchi",
};
const sectionDescriptions = {
  "Umumiy ko‘rinish": "Shahar bo‘ylab jarayonlar bir qarashda. Barcha ko‘rsatkichlar namuna ma’lumot.",
  "Jonli xarita": "Transport, nuqtalar va marshrutlar uchun interaktiv 3D ish maydoni.",
  "Transport": "Flot, haydovchi va marshrutlarning joriy demo holati.",
  "Xodimlar": "Navbatchilik, hudud va vazifalar bo‘yicha jamoa reestri.",
  "Yig‘ish nuqtalari": "To‘lish darajasi va xizmat navbati bo‘yicha nazorat.",
  "Qayta ishlash": "Material oqimi va partiya bosqichlarini boshqarish.",
  "Tahlil": "Operatsion tendensiyalar va marshrut taqqoslanishi.",
  "AI yordamchi": "Namuna suhbat, hujjat xulosasi va operatsion tavsiyalar.",
};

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

function OperationsMap({ layers, selected, onSelect, zoom, setZoom, tilted, tick, snapshot, resetView, cameraCommand, onRotate, actions }) {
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
      <ThreeSceneMap buildings={buildings} vehicles={vehicles} points={points} layers={layers} selected={selected} tilted={tilted} zoom={zoom} setZoom={setZoom} onSelect={onSelect} onReady={setWebglReady} demoTick={tick} resetView={resetView} cameraCommand={cameraCommand} />
    </div>
    <div className="map-compass"><span>N</span><span>↗</span></div>
    <div className="map-zoom"><button type="button" onClick={() => setZoom(Math.min(2.4, +(zoom + .15).toFixed(2)))} aria-label="Xaritani yaqinlashtirish"><Plus size={17} /></button><span>{Math.round(zoom * 100)}%</span><button type="button" onClick={() => setZoom(Math.max(.75, +(zoom - .15).toFixed(2)))} aria-label="Xaritani uzoqlashtirish"><Minus size={17} /></button></div>
    <div className="map-rotate"><button type="button" onClick={() => onRotate(-1)} disabled={!tilted} aria-label="Xaritani chapga aylantirish" title="Chapga aylantirish"><RotateCcw size={15} /></button><button type="button" onClick={() => onRotate(1)} disabled={!tilted} aria-label="Xaritani o‘ngga aylantirish" title="O‘ngga aylantirish"><RotateCw size={15} /></button></div>
    <div className="map-legend"><span><i className="legend-dot green" /> Transport</span><span><i className="legend-dot mint" /> Yig‘ish nuqtasi</span><span><i className="legend-line" /> Marshrut</span></div>
    {selectedData && <div className="map-detail"><button type="button" className="map-detail-close" onClick={() => onSelect(null)} aria-label="Tafsilotni yopish"><X size={14} /></button><span className="map-detail-label">{selectedVehicle ? "TRANSPORT" : selectedPoint.type.toUpperCase()}</span><strong>{selectedVehicle ? selectedVehicle.id : selectedPoint.name}</strong><p>{selectedVehicle ? `${selectedVehicle.route} · ${actions.rerouted.includes(selectedVehicle.id) ? "Qayta yo‘naltirildi · demo" : snapshot?.scenario === "alert" && selectedVehicle.id === "TR-008" ? "Kechikmoqda" : selectedVehicle.status}` : actions.dispatched.includes(selectedPoint.id) ? "Brigada yuborildi · demo" : selectedPoint.status}</p><span className="map-detail-bottom"><span className="live-pulse" /> Demo holat</span></div>}
  </div>;
}

export default function Dashboard() {
  const root = useRef(null);
  const [activeTab, setActiveTab] = useState("Umumiy ko‘rinish");
  const [layers, setLayers] = useState({ routes: true, vehicles: true, points: true });
  const [selected, setSelected] = useState(null);
  const [zoom, setZoom] = useState(1);
  const [tilted, setTilted] = useState(true);
  const [resetView, setResetView] = useState(0);
  const [cameraCommand, setCameraCommand] = useState(null);
  const [query, setQuery] = useState("");
  const [mobileMenu, setMobileMenu] = useState(false);
  const [notice, setNotice] = useState(false);
  const [scenario, setScenario] = useState("normal");
  const [playing, setPlaying] = useState(false);
  const [tick, setTick] = useState(0);
  const [period, setPeriod] = useState(7);
  const [actions, setActions] = useState(emptyActions);
  const snapshot = useMemo(() => buildDemoSnapshot(scenario, tick), [scenario, tick]);
  const fleetVehicles = useMemo(() => vehicles.map((vehicle, index) => ({
    ...vehicle,
    progress: Math.min(99, vehicle.progress + tick * (index + 2)),
    status: scenario === "alert" && vehicle.id === "TR-008" ? "Kechikmoqda" : scenario === "peak" && vehicle.id === "TR-021" ? "Yuqori yuklama" : vehicle.status,
    statusType: scenario === "peak" && vehicle.id === "TR-021" ? "amber" : vehicle.statusType,
  })), [scenario, tick]);
  const visibleVehicles = useMemo(() => fleetVehicles.filter(vehicle => `${vehicle.id} ${vehicle.driver} ${vehicle.route}`.toLowerCase().includes(query.toLowerCase())), [fleetVehicles, query]);

  useEffect(() => {
    if (!playing) return;
    const interval = window.setInterval(() => setTick(value => (value + 1) % 7), 2600);
    return () => window.clearInterval(interval);
  }, [playing]);

  useEffect(() => {
    const syncSection = () => {
      const slug = window.location.hash.slice(1);
      setActiveTab(Object.keys(sectionSlugs).find(label => sectionSlugs[label] === slug) || "Umumiy ko‘rinish");
    };
    syncSection();
    window.addEventListener("popstate", syncSection);
    window.addEventListener("hashchange", syncSection);
    return () => {
      window.removeEventListener("popstate", syncSection);
      window.removeEventListener("hashchange", syncSection);
    };
  }, []);

  useEffect(() => {
    if (!mobileMenu) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const closeOnEscape = event => { if (event.key === "Escape") setMobileMenu(false); };
    document.addEventListener("keydown", closeOnEscape);
    return () => { document.body.style.overflow = previous; document.removeEventListener("keydown", closeOnEscape); };
  }, [mobileMenu]);

  useEffect(() => {
    if (activeTab === "Jonli xarita" && window.matchMedia("(max-width: 900px)").matches) {
      document.querySelector(".map-panel")?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, [activeTab]);

  useGSAP(() => { const mm = gsap.matchMedia(); mm.add("(prefers-reduced-motion: no-preference)", () => { gsap.to(".route-line", { strokeDashoffset: -34, duration: 2.5, ease: "none", repeat: -1 }); }); return () => mm.revert(); }, { scope: root });

  const showMapOnSmallScreen = () => {
    if (window.matchMedia("(max-width: 900px)").matches) {
      document.querySelector(".map-panel")?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };
  const selectNav = (label) => {
    setActiveTab(label);
    setMobileMenu(false);
    const hash = sectionSlugs[label];
    window.history.pushState(null, "", hash ? `/dashboard#${hash}` : "/dashboard");
    if (label === "Transport") setLayers(s => ({ ...s, vehicles: true }));
    if (label === "Yig‘ish nuqtalari") setLayers(s => ({ ...s, points: true }));
    if (label !== "Jonli xarita") {
      if (window.matchMedia("(max-width: 760px)").matches) window.scrollTo({ top: 0, behavior: "smooth" });
      else document.querySelector(".dashboard-main")?.scrollTo({ top: 0, behavior: "smooth" });
    }
  };
  const toggleLayer = (name) => setLayers(s => ({ ...s, [name]: !s[name] }));
  const rotateMap = (direction) => setCameraCommand(command => ({ id: (command?.id || 0) + 1, direction }));
  const selectMapObject = (id) => {
    setSelected(id);
    if (id) setLayers(s => ({ ...s, [id.startsWith("TR-") ? "vehicles" : "points"]: true }));
    if (id) showMapOnSmallScreen();
  };
  const openMap = id => { selectNav("Jonli xarita"); selectMapObject(id); };

  const mapPanel = (<section className="dashboard-panel map-panel"><div className="panel-header"><div><div className="panel-title-row"><h2>Jonli operatsion xarita</h2><span className="live-label"><span className="live-pulse" /> DEMO</span></div><p>Transport, marshrut va yig‘ish nuqtalarining 3D ko‘rinishi</p></div><button type="button" className="panel-icon-button" onClick={() => { setZoom(1); setSelected(null); setTilted(true); setResetView(value => value + 1); }} aria-label="Xaritani tiklash"><Maximize2 size={18} /></button></div><div className="map-toolbar"><div className="map-toolbar-label"><Layers3 size={16} /> Qatlamlar</div><button type="button" aria-pressed={layers.routes} className={layers.routes ? "active" : ""} onClick={() => toggleLayer("routes")}>Marshrutlar</button><button type="button" aria-pressed={layers.vehicles} className={layers.vehicles ? "active" : ""} onClick={() => toggleLayer("vehicles")}>Transport</button><button type="button" aria-pressed={layers.points} className={layers.points ? "active" : ""} onClick={() => toggleLayer("points")}>Nuqtalar</button><button type="button" aria-pressed={tilted} className={tilted ? "active" : ""} onClick={() => setTilted(!tilted)}>{tilted ? "3D" : "2D"}</button><button type="button" onClick={() => selectMapObject("F-01")}>Majmua</button><button type="button" onClick={() => selectMapObject("TR-014")}>Flot</button></div><OperationsMap layers={layers} selected={selected} onSelect={selectMapObject} zoom={zoom} setZoom={setZoom} tilted={tilted} tick={tick} snapshot={snapshot} resetView={resetView} cameraCommand={cameraCommand} onRotate={rotateMap} actions={actions} /></section>);

  return <div ref={root} className="dashboard-shell">
    <aside className={`dashboard-sidebar ${mobileMenu ? "open" : ""}`}><div className="sidebar-top"><Link href="/" className="brand dashboard-brand"><span className="brand-mark"><Recycle size={19} strokeWidth={2.5} /></span><span>aylana<span className="brand-dot">.</span></span></Link><span className="sidebar-app-tag">OPERATSIYALAR</span><button type="button" className="sidebar-close-button" onClick={() => setMobileMenu(false)} aria-label="Menyuni yopish"><X size={19} /></button></div><div className="sidebar-section-caption">ISH MAYDONI</div><nav className="sidebar-nav" aria-label="Dashboard navigatsiyasi">{nav.map(({label, icon: Icon}) => <button key={label} type="button" className={activeTab === label ? "active" : ""} onClick={() => selectNav(label)} title={label} aria-current={activeTab === label ? "page" : undefined}><Icon size={18} strokeWidth={1.9} /><span>{label}</span>{label === "AI yordamchi" && <span className="nav-new">NEW</span>}</button>)}</nav><div className="sidebar-bottom"><div className="sidebar-help"><div className="sidebar-help-icon"><CircleHelp size={18} /></div><strong>Platforma bo‘ylab sayohat</strong><p>Demo imkoniyatlarini bir ekranda ko‘ring.</p><button type="button" onClick={() => {selectNav("Umumiy ko‘rinish"); setSelected("TR-014");}}>Boshlash <ArrowUpRight size={14} /></button></div><div className="sidebar-user"><div className="user-avatar">AD</div><div><strong>Demo Admin</strong><span>Ko‘rish rejimi</span></div><ChevronDown size={16} /></div></div></aside>
    <main className="dashboard-main"><header className="dashboard-topbar"><div className="dashboard-breadcrumb"><button type="button" className="mobile-menu-button" onClick={() => setMobileMenu(!mobileMenu)} aria-label="Menyuni ochish" aria-expanded={mobileMenu}><Menu size={21} /></button><span>Platforma</span><span className="breadcrumb-separator">/</span><strong>{activeTab}</strong></div><div className="dashboard-top-actions"><span className="demo-tag"><span className="live-pulse" /> DEMO MA’LUMOT</span><button type="button" className="top-icon-button" aria-label="Bildirishnomalar" onClick={() => setNotice(!notice)}><Bell size={19} /><i /></button><div className="top-avatar">AD</div></div>{notice && <div className="notice-popover"><strong>Bildirishnomalar</strong><p>{snapshot.alert}</p><button type="button" onClick={() => { setNotice(false); selectMapObject(scenario === "peak" ? "P-112" : "TR-008"); selectNav("Jonli xarita"); }}>Xaritada ko‘rish</button></div>}</header>
      <div className="dashboard-content"><div className="dashboard-heading"><div><div className="dashboard-heading-top"><span className="heading-dot" /> OPERATSION MARKAZ <span className="heading-rule" /></div><h1>{activeTab}</h1><p>{sectionDescriptions[activeTab]}</p></div><div className="heading-actions"><span className="date-chip"><CalendarDays size={16} /> 5-dekabr, 2026</span><Link href="/" className="home-return"><ArrowLeft size={16} /> Saytga qaytish</Link></div></div>
      <DemoControls scenario={scenario} onScenario={value => { setScenario(value); setTick(0); setPlaying(false); }} playing={playing} onPlaying={setPlaying} tick={tick} onStep={() => setTick(value => (value + 1) % 7)} onReset={() => { setScenario("normal"); setTick(0); setPlaying(false); setSelected(null); setLayers({ routes: true, vehicles: true, points: true }); setZoom(1); setTilted(true); setQuery(""); setPeriod(7); setActions(emptyActions()); setResetView(value => value + 1); }} />
      {activeTab === "Umumiy ko‘rinish" ? <>
      <section className="kpi-grid" aria-label="Asosiy ko‘rsatkichlar">
        <button type="button" className="dashboard-kpi" onClick={() => selectNav("Qayta ishlash")}><div><span>Bugungi yig‘im</span><Recycle size={20} /></div><strong>{snapshot.collected} <small>t</small></strong><p><span className="kpi-up">↗ 12.8%</span> kechagi kunga nisbatan</p></button>
        <button type="button" className="dashboard-kpi" onClick={() => selectNav("Transport")}><div><span>Faol transport</span><Truck size={21} /></div><strong>{snapshot.activeVehicles} <small>/ 28</small></strong><p><span className="kpi-status"><i /> Marshrutda</span> · {28 - snapshot.activeVehicles} ta bazada</p></button>
        <button type="button" className="dashboard-kpi" onClick={() => selectNav("Yig‘ish nuqtalari")}><div><span>Yig‘ish nuqtalari</span><MapPin size={21} /></div><strong>{formatCount(snapshot.stops)}</strong><p><span className="kpi-up">{snapshot.efficiency}%</span> xizmat ko‘rsatildi</p></button>
        <button type="button" className="dashboard-kpi" onClick={() => selectNav("Xodimlar")}><div><span>Navbatchi jamoa</span><Users size={21} /></div><strong>{snapshot.workers} <small>kishi</small></strong><p><span className="kpi-up">↗ 6 ta</span> jamoa maydonda</p></button>
      </section>

      <div className="dashboard-primary-grid">{mapPanel}
      <section className="dashboard-panel fleet-panel"><div className="panel-header"><div><h2>Transport holati</h2><p>Hozirgi marshrutlar · namuna</p></div><span className="fleet-count">{visibleVehicles.length} ta</span></div><label className="fleet-search"><Search size={17} /><input value={query} onChange={e => setQuery(e.target.value)} placeholder="Transport yoki marshrut qidirish" aria-label="Transport qidirish" /></label><div className="fleet-list">{visibleVehicles.length ? visibleVehicles.map(v => <button type="button" className={`fleet-row ${selected === v.id ? "selected" : ""}`} key={v.id} onClick={() => {setSelected(v.id); setLayers(s => ({...s, vehicles: true}));}}><span className="fleet-row-icon"><Truck size={20} /></span><span className="fleet-row-main"><strong>{v.id} <small>{v.driver}</small></strong><span>{v.route}</span><span className="fleet-progress"><i style={{width:`${v.progress}%`}} /></span></span><span className="fleet-row-meta"><span className={v.statusType}>{v.status}</span><b>{v.progress}%</b></span></button>) : <div className="fleet-empty">Mos transport topilmadi.</div>}</div><div className="fleet-footer"><span>{snapshot.activeVehicles} ta transport faol</span><button type="button" onClick={() => selectNav("Transport")}>Barchasini ko‘rish <ArrowRight size={15} /></button></div></section></div>

      <DashboardInsights snapshot={snapshot} scenario={scenario} tick={tick} period={period} onPeriod={setPeriod} onSelect={selectMapObject} onNav={selectNav} />
      </> : <DashboardModules activeTab={activeTab} mapPanel={mapPanel} vehicles={fleetVehicles} points={points} snapshot={snapshot} scenario={scenario} period={period} onPeriod={setPeriod} onMap={openMap} actions={actions} onActions={setActions} />}
      <div className="dashboard-footnote"><span>AYLANA PLATFORMASI / FRONTEND DEMO</span><span>Ma’lumotlar, xarita va AI tavsiyasi tasviriy namunadir.</span></div></div>
    </main>{mobileMenu && <button className="sidebar-backdrop" type="button" aria-label="Menyuni yopish" onClick={() => setMobileMenu(false)} />}
  </div>;
}
