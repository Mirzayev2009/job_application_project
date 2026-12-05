"use client";

import { useState } from "react";
import { Activity, ArrowRight, ArrowUpRight, Boxes, Check, ChevronDown, Factory, FileText, MapPin, Recycle, Route, Search, ShieldCheck, Sparkles, Truck, Users } from "lucide-react";
import DemoAssistant from "./DemoAssistant";
import { formatCount } from "./demo-data";

const routeRows = [
  { id: "R-04", district: "Yunusobod", vehicle: "TR-014", point: "P-048", stops: "32 / 42", progress: 76, eta: "18 daqiqa" },
  { id: "R-02", district: "Mirzo Ulug‘bek", vehicle: "TR-021", point: "P-112", stops: "24 / 41", progress: 58, eta: "26 daqiqa" },
  { id: "R-07", district: "Shayxontohur", vehicle: "TR-008", point: "P-083", stops: "16 / 38", progress: 42, eta: "42 daqiqa" },
  { id: "R-01", district: "Chilonzor", vehicle: "TR-032", point: "F-01", stops: "40 / 44", progress: 91, eta: "9 daqiqa" },
];

const workers = [
  { id: "AK", name: "Aziz Karimov", role: "Haydovchi", district: "Yunusobod", vehicle: "TR-014", shift: "08:00–18:00", task: "R-04 · 42 bekat", status: "Maydonda" },
  { id: "DM", name: "Dilnoza M.", role: "Hudud nazoratchisi", district: "Mirzo Ulug‘bek", vehicle: "TR-021", shift: "08:00–18:00", task: "P-112 nazorati", status: "Maydonda" },
  { id: "JS", name: "Javohir S.", role: "Haydovchi", district: "Shayxontohur", vehicle: "TR-008", shift: "07:00–17:00", task: "R-07 · kechikish", status: "E’tibor kerak" },
  { id: "BM", name: "Bekzod M.", role: "Guruh rahbari", district: "Chilonzor", vehicle: "TR-032", shift: "09:00–19:00", task: "R-01 · 44 bekat", status: "Maydonda" },
];

const pointMeta = {
  "P-048": { fill: 24, priority: "Xizmat ko‘rsatildi", zone: "Yunusobod · 4-sektor", last: "09:24" },
  "P-112": { fill: 82, priority: "Tez orada yig‘ish", zone: "Mirzo Ulug‘bek · 2-sektor", last: "Kecha 16:12" },
  "P-083": { fill: 68, priority: "Navbatda", zone: "Chilonzor · 1-sektor", last: "Kecha 18:40" },
};

const materials = [
  { name: "Plastik", base: 42.8, share: 34, outcome: "Polimer granula", tone: "green" },
  { name: "Qog‘oz", base: 31.2, share: 25, outcome: "Qadoq xomashyosi", tone: "lime" },
  { name: "Metall", base: 18.6, share: 15, outcome: "Metall xomashyo", tone: "amber" },
  { name: "Shisha", base: 14.7, share: 12, outcome: "Shisha granulasi", tone: "blue" },
];

function SectionIntro({ eyebrow, title, detail, right }) {
  return <div className="module-intro"><div><span className="module-eyebrow">{eyebrow}</span><h2>{title}</h2><p>{detail}</p></div>{right && <div className="module-intro-right">{right}</div>}</div>;
}

function MetricStrip({ items }) {
  return <div className="module-metric-strip">{items.map(item => <div key={item.label}><span>{item.label}</span><strong>{item.value}</strong><small>{item.note}</small></div>)}</div>;
}

function MapOperations({ mapPanel, snapshot, onMap }) {
  const [routeId, setRouteId] = useState("R-04");
  const current = routeRows.find(route => route.id === routeId);
  return <section className="module-screen module-map-screen" aria-label="Jonli xarita ish maydoni">
    <SectionIntro eyebrow="HUDUDLAR NAZORATI" title="Shahar bir qarashda" detail="Belgini tanlang, xaritani aylantiring va marshrut holatini tekshiring. Barcha joylashuvlar demo koordinatalar." right={<span className="module-live"><span className="live-pulse" /> {snapshot.activeVehicles} transport faol</span>} />
    <div className="module-map-grid"><div className="module-map-main">{mapPanel}</div><aside className="dashboard-panel module-route-panel"><div className="module-panel-head"><div><span>MARSHRUT NAZORATI</span><h3>Bugungi yo‘nalishlar</h3></div><Route size={19} /></div><div className="module-route-list">{routeRows.map(route => <button key={route.id} type="button" className={`module-route-row ${routeId === route.id ? "selected" : ""}`} onClick={() => { setRouteId(route.id); onMap(route.vehicle); }}><span className="module-route-id">{route.id}</span><span className="module-route-info"><strong>{route.district}</strong><small>{route.vehicle} · {route.stops} bekat</small></span><b>{route.progress}%</b></button>)}</div><div className="module-route-detail"><span>TANLANGAN MARSHRUT</span><strong>{current.district} · {current.id}</strong><p>Keyingi bekat {current.point}. Taxminiy yetib borish: {current.eta}.</p><div className="module-progress"><i style={{ width: `${current.progress}%` }} /></div><button type="button" onClick={() => onMap(current.point)}>Keyingi bekatni ko‘rish <ArrowUpRight size={15} /></button></div></aside></div>
  </section>;
}

function TransportOperations({ vehicles, snapshot, onMap, actions, onActions }) {
  const [filter, setFilter] = useState("Barchasi");
  const [query, setQuery] = useState("");
  const [selectedId, setSelectedId] = useState("TR-014");
  const rerouted = actions.rerouted.includes(selectedId);
  const selected = vehicles.find(vehicle => vehicle.id === selectedId) || vehicles[0];
  const rows = vehicles.filter(vehicle => (filter === "Barchasi" || (filter === "Kechikmoqda" ? vehicle.statusType === "amber" : vehicle.statusType === "green")) && `${vehicle.id} ${vehicle.driver} ${vehicle.route}`.toLocaleLowerCase("uz").includes(query.toLocaleLowerCase("uz")));
  return <section className="module-screen" aria-label="Transport boshqaruvi">
    <SectionIntro eyebrow="FLOT BOSHQARUVI" title="Transport holati" detail="Marshrut bajarilishi, haydovchi va kechikishni bitta ro‘yxatda boshqaring. Ro‘yxatda 4 ta namuna transport bor." right={<span className="module-live"><span className="live-pulse" /> {snapshot.activeVehicles} / 28 faol</span>} />
    <MetricStrip items={[{ label: "Marshrutda", value: snapshot.activeVehicles, note: "butun flot · demo" }, { label: "Bazadagi transport", value: 28 - snapshot.activeVehicles, note: "ishga tayyor" }, { label: "Kechikish signali", value: "01", note: "TR-008" }]} />
    <div className="module-two-column"><section className="dashboard-panel module-list-panel"><div className="module-panel-head"><div><span>TRANSPORT REESTRI</span><h3>Maydondagi transport</h3></div><Truck size={19} /></div><div className="module-filterbar"><label className="module-search"><Search size={16} /><input aria-label="Transportni qidirish" value={query} onChange={event => setQuery(event.target.value)} placeholder="ID, haydovchi yoki hudud" /></label><div className="module-segmented" aria-label="Transport holati filtri">{["Barchasi", "Marshrutda", "Kechikmoqda"].map(value => <button key={value} type="button" aria-pressed={filter === value} onClick={() => setFilter(value)}>{value}</button>)}</div></div><div className="module-table-head"><span>TRANSPORT / HAYDOVCHI</span><span>MARSHRUT</span><span>BAJARILDI</span><span>HOLAT</span></div><div className="module-table-body">{rows.length ? rows.map(vehicle => <button type="button" key={vehicle.id} className={`module-vehicle-row ${selectedId === vehicle.id ? "selected" : ""}`} onClick={() => setSelectedId(vehicle.id)}><span><span className="module-row-icon"><Truck size={17} /></span><span><strong>{vehicle.id}</strong><small>{vehicle.driver}</small></span></span><span>{vehicle.route}</span><span><b>{vehicle.progress}%</b><i className="module-progress"><i style={{ width: `${vehicle.progress}%` }} /></i></span><span className={`module-status ${vehicle.statusType}`}>{vehicle.status}</span></button>) : <div className="module-empty">Bu filtrga mos transport topilmadi.</div>}</div></section><aside className="dashboard-panel module-detail-panel"><div className="module-panel-head"><div><span>TRANSPORT KARTASI</span><h3>{selected.id}</h3></div><span className={`module-status ${selected.statusType}`}>{rerouted ? "Qayta yo‘naltirildi" : selected.status}</span></div><div className="module-detail-hero"><Truck size={40} strokeWidth={1.4} /><strong>{selected.progress}%</strong><span>marshrut bajarildi</span></div><dl className="module-facts"><div><dt>Haydovchi</dt><dd>{selected.driver}</dd></div><div><dt>Hudud</dt><dd>{selected.route}</dd></div><div><dt>Keyingi bekat</dt><dd>{routeRows.find(route => route.vehicle === selected.id)?.point}</dd></div><div><dt>Holat</dt><dd>{rerouted ? "Yangi topshiriq yuborildi · demo" : selected.status}</dd></div></dl><button type="button" className="module-primary-action" onClick={() => onMap(selected.id)}>Xaritada kuzatish <ArrowUpRight size={16} /></button><button type="button" className="module-secondary-action" onClick={() => onActions(current => ({ ...current, rerouted: rerouted ? current.rerouted.filter(id => id !== selectedId) : [...current.rerouted, selectedId] }))}>{rerouted ? "Topshiriqni bekor qilish" : "Qayta yo‘naltirish · demo"} <ArrowRight size={15} /></button></aside></div>
  </section>;
}

function WorkerOperations({ snapshot, onMap, actions, onActions }) {
  const [selectedId, setSelectedId] = useState("AK");
  const assigned = actions.assigned;
  const selected = workers.find(worker => worker.id === selectedId);
  const isAssigned = assigned.includes(selectedId);
  return <section className="module-screen" aria-label="Xodimlar boshqaruvi">
    <SectionIntro eyebrow="JAMOA VA NAVBATCHILIK" title="Maydondagi xodimlar" detail="Kim qaysi hududda va qaysi transport bilan ishlayotganini tekshiring. 4 profil namunaviy reestrdan olingan." right={<span className="module-live"><Users size={16} /> {snapshot.workers} navbatchi</span>} />
    <MetricStrip items={[{ label: "Navbatchilikda", value: snapshot.workers, note: "butun jamoa · demo" }, { label: "Ko‘rsatilgan profil", value: workers.length, note: "namuna yozuv" }, { label: "E’tibor kerak", value: "01", note: "R-07 yo‘nalishi" }]} />
    <div className="module-two-column module-people-grid"><section className="dashboard-panel module-list-panel"><div className="module-panel-head"><div><span>NAVBATCHILIK REESTRI</span><h3>Jamoa a’zolari</h3></div><Users size={19} /></div><div className="module-worker-list">{workers.map(worker => <button type="button" key={worker.id} className={`module-worker-row ${selectedId === worker.id ? "selected" : ""}`} onClick={() => setSelectedId(worker.id)}><span className="module-worker-avatar">{worker.id}</span><span className="module-worker-name"><strong>{worker.name}</strong><small>{worker.role} · {worker.district}</small></span><span className={`module-status ${worker.status === "E’tibor kerak" ? "amber" : "green"}`}>{worker.status}</span></button>)}</div></section><aside className="dashboard-panel module-detail-panel"><div className="module-panel-head"><div><span>XODIM KARTASI</span><h3>{selected.name}</h3></div><span className="module-worker-avatar">{selected.id}</span></div><p className="module-detail-description">{selected.role} · {selected.district}</p><dl className="module-facts"><div><dt>Navbatchilik</dt><dd>{selected.shift}</dd></div><div><dt>Transport</dt><dd>{selected.vehicle}</dd></div><div><dt>Joriy vazifa</dt><dd>{isAssigned ? "Qo‘shimcha nuqta biriktirildi" : selected.task}</dd></div><div><dt>Holat</dt><dd>{selected.status}</dd></div></dl><button type="button" className="module-primary-action" onClick={() => onMap(selected.vehicle)}>Transportni xaritada ko‘rish <ArrowUpRight size={16} /></button><button type="button" className="module-secondary-action" onClick={() => onActions(current => ({ ...current, assigned: isAssigned ? current.assigned.filter(id => id !== selectedId) : [...current.assigned, selectedId] }))}>{isAssigned ? "Qo‘shimcha vazifani bekor qilish" : "Qo‘shimcha vazifa berish · demo"} <ArrowRight size={15} /></button></aside></div>
  </section>;
}

function CollectionOperations({ points, snapshot, onMap, actions, onActions }) {
  const collectionPoints = points.filter(point => point.id.startsWith("P-"));
  const [selectedId, setSelectedId] = useState("P-112");
  const [filter, setFilter] = useState("Barchasi");
  const dispatched = actions.dispatched;
  const selected = collectionPoints.find(point => point.id === selectedId);
  const metadata = pointMeta[selectedId];
  const isDispatched = dispatched.includes(selectedId);
  const rows = collectionPoints.filter(point => filter === "Barchasi" || (filter === "Yuqori to‘lish" ? pointMeta[point.id].fill >= 70 : pointMeta[point.id].fill < 70));
  return <section className="module-screen" aria-label="Yig‘ish nuqtalari boshqaruvi">
    <SectionIntro eyebrow="KONTEYNERLAR NAZORATI" title="Nuqtalar va xizmat navbati" detail="To‘lish darajasini ko‘ring, xizmat navbatini belgilang va nuqtani xaritada toping. 3 joy namuna sifatida berilgan." right={<span className="module-live"><MapPin size={16} /> {formatCount(snapshot.stops)} xizmat · demo</span>} />
    <MetricStrip items={[{ label: "Xizmat ko‘rsatilgan", value: formatCount(snapshot.stops), note: "kunlik namuna" }, { label: "Yuqori to‘lish", value: "01", note: "P-112 · 82%" }, { label: "Navbatda", value: "01", note: "P-083" }]} />
    <div className="module-two-column"><section className="dashboard-panel module-list-panel"><div className="module-panel-head"><div><span>NUQTALAR REESTRI</span><h3>Hududlar bo‘yicha holat</h3></div><Boxes size={19} /></div><div className="module-segmented module-point-filters" aria-label="Nuqta filtri">{["Barchasi", "Yuqori to‘lish", "Qolganlari"].map(value => <button key={value} type="button" aria-pressed={filter === value} onClick={() => setFilter(value)}>{value}</button>)}</div><div className="module-point-list">{rows.map(point => { const meta = pointMeta[point.id]; return <button type="button" className={`module-point-row ${selectedId === point.id ? "selected" : ""}`} key={point.id} onClick={() => setSelectedId(point.id)}><span className="module-point-symbol"><MapPin size={19} /></span><span><strong>{point.name}</strong><small>{meta.zone}</small></span><span className="module-fill"><b>{meta.fill}%</b><i className="module-progress"><i style={{ width: `${meta.fill}%` }} /></i></span></button>; })}</div></section><aside className="dashboard-panel module-detail-panel"><div className="module-panel-head"><div><span>NUQTA KARTASI</span><h3>{selected.id}</h3></div><span className={`module-status ${metadata.fill >= 70 ? "amber" : "green"}`}>{isDispatched ? "Brigada yuborildi" : metadata.priority}</span></div><div className="module-fill-hero"><span>{metadata.fill}<small>%</small></span><p>konteyner to‘lishi</p><div className="module-progress"><i style={{ width: `${metadata.fill}%` }} /></div></div><dl className="module-facts"><div><dt>Hudud</dt><dd>{metadata.zone}</dd></div><div><dt>So‘nggi xizmat</dt><dd>{metadata.last}</dd></div><div><dt>Obyekt</dt><dd>{selected.type}</dd></div><div><dt>Holat</dt><dd>{isDispatched ? "Xizmat topshirig‘i ochildi · demo" : metadata.priority}</dd></div></dl><button type="button" className="module-primary-action" onClick={() => onMap(selected.id)}>Xaritada ko‘rish <ArrowUpRight size={16} /></button><button type="button" className="module-secondary-action" onClick={() => onActions(current => ({ ...current, dispatched: isDispatched ? current.dispatched.filter(id => id !== selectedId) : [...current.dispatched, selectedId] }))}>{isDispatched ? "Topshiriqni bekor qilish" : "Brigada yuborish · demo"} <ArrowRight size={15} /></button></aside></div>
  </section>;
}

function ProcessingOperations({ snapshot, onMap, actions, onActions }) {
  const [selected, setSelected] = useState("Plastik");
  const stage = actions.batchStages[selected] ?? 1;
  const material = materials.find(item => item.name === selected);
  const amount = (material.base * snapshot.collected / 128.4).toFixed(1);
  const stages = ["Qabul", "Saralash", "Qayta ishlash", "Tayyor mahsulot"];
  return <section className="module-screen" aria-label="Qayta ishlash boshqaruvi">
    <SectionIntro eyebrow="MATERIAL OQIMI" title="Saralash va qayta ishlash" detail="Material qabulidan yangi mahsulotgacha bo‘lgan jarayonni kuzating. Partiya harakati mahalliy demo holatida ishlaydi." right={<button type="button" className="module-text-action" onClick={() => onMap("F-01")}>Majmuani xaritada ko‘rish <ArrowUpRight size={15} /></button>} />
    <MetricStrip items={[{ label: "Bugungi yig‘im", value: `${snapshot.collected} t`, note: "kiruvchi oqim" }, { label: "Saralash ulushi", value: "84%", note: "namuna ko‘rsatkich" }, { label: "Material turi", value: "04", note: "kuzatuvda" }]} />
    <div className="module-two-column module-processing-grid"><section className="dashboard-panel module-list-panel"><div className="module-panel-head"><div><span>MATERIAL BALANSI</span><h3>Bugungi oqim</h3></div><Factory size={19} /></div><div className="module-material-list">{materials.map(item => <button type="button" key={item.name} className={`module-material-row ${selected === item.name ? "selected" : ""}`} onClick={() => setSelected(item.name)}><span className={`module-material-dot ${item.tone}`} /><span><strong>{item.name}</strong><small>{item.outcome}</small></span><span><b>{(item.base * snapshot.collected / 128.4).toFixed(1)} t</b><small>{item.share}% oqim</small></span></button>)}</div><div className="module-list-footer"><Recycle size={17} /> Namuna partiyalar mahalliy holatda yangilanadi</div></section><aside className="dashboard-panel module-detail-panel"><div className="module-panel-head"><div><span>PARTIYA KARTASI · B-204</span><h3>{selected}</h3></div><span className="module-status green">Jarayonda</span></div><div className="module-batch-number"><strong>{amount} t</strong><span>qabul qilingan material</span></div><div className="module-stage-list">{stages.map((name, index) => <div key={name} className={index <= stage ? "done" : ""}><span>{index < stage ? <Check size={13} /> : index + 1}</span><div><strong>{name}</strong><small>{index === stage ? "Joriy bosqich" : index < stage ? "Bajarildi" : "Kutilmoqda"}</small></div></div>)}</div><button type="button" className="module-primary-action" disabled={stage === stages.length - 1} onClick={() => onActions(current => ({ ...current, batchStages: { ...current.batchStages, [selected]: Math.min(stages.length - 1, stage + 1) } }))}>{stage === stages.length - 1 ? "Partiya tayyor · demo" : "Keyingi bosqichga o‘tkazish"} <ArrowRight size={16} /></button><p className="module-detail-note">Natija: {material.outcome}. Harakat faqat ushbu demo sessiyada saqlanadi.</p></aside></div>
  </section>;
}

function AnalyticsOperations({ snapshot, scenario, period, onPeriod, onMap }) {
  const values = Array.from({ length: 16 }, (_, index) => 50 + index * 2.3 + Math.sin(index * 1.18) * 8 + (scenario === "peak" ? 8 : scenario === "alert" ? -9 : 0));
  const chartPoints = values.map((value, index) => `${index * 40},${145 - value}`).join(" ");
  return <section className="module-screen" aria-label="Operatsion tahlil">
    <SectionIntro eyebrow="OPERATSION TAHLIL" title="Natijalar va tendensiyalar" detail="Yig‘ish samaradorligi, marshrutlar va material chiqishini bir sahifada solishtiring. Grafiklar demo ssenariysiga bog‘langan." right={<button type="button" className="module-period" onClick={() => onPeriod(period === 7 ? 30 : 7)} aria-label="Tahlil davrini almashtirish">So‘nggi {period} kun <ChevronDown size={16} /></button>} />
    <MetricStrip items={[{ label: "Yig‘ish samaradorligi", value: `${snapshot.efficiency}%`, note: snapshot.delta }, { label: "Bugungi material", value: `${snapshot.collected} t`, note: "qabul qilindi" }, { label: "Xizmat nuqtalari", value: formatCount(snapshot.stops), note: "demo ma’lumot" }]} />
    <div className="module-analytics-grid"><section className="dashboard-panel module-chart-panel"><div className="module-panel-head"><div><span>YIG‘ISH DINAMIKASI</span><h3>Kunlik bajarilish</h3></div><Activity size={19} /></div><div className="module-chart-value"><strong>{snapshot.efficiency}%</strong><span>{snapshot.delta} · oldingi davrga nisbatan</span></div><div className="module-chart"><svg viewBox="0 0 600 160" preserveAspectRatio="none" role="img" aria-label={`${period} kunlik yig‘ish samaradorligi namuna grafigi`}><path d="M0 130H600M0 90H600M0 50H600" stroke="#e4ece1" strokeDasharray="4 6" /><polyline points={chartPoints} fill="none" stroke="#7ba755" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" /></svg><div><span>{period === 7 ? "01 DEK" : "01 NOY"}</span><span>O‘RTA DAVR</span><span>05 DEK</span></div></div></section><section className="dashboard-panel module-route-comparison"><div className="module-panel-head"><div><span>MARSHRUTLAR</span><h3>Bajarilish taqqoslanishi</h3></div><Route size={19} /></div>{routeRows.map(route => <button type="button" key={route.id} onClick={() => onMap(route.vehicle)}><span><strong>{route.id}</strong> {route.district}</span><b>{route.progress}%</b><i className="module-progress"><i style={{ width: `${route.progress}%` }} /></i></button>)}</section></div><div className="module-analytics-footer"><span><ShieldCheck size={17} /> Ma’lumotlar namuna ssenariydan hisoblanadi</span><button type="button" onClick={() => onMap(scenario === "peak" ? "P-112" : "TR-008")}>Operatsion signalni xaritada tekshirish <ArrowUpRight size={15} /></button></div>
  </section>;
}

function AIOperations({ snapshot, onMap }) {
  const documents = [
    { id: "01", name: "Kunlik yig‘im hisoboti", type: "PDF · namuna", finding: `${snapshot.collected} t material yig‘ildi. Samaradorlik ${snapshot.efficiency}%.` },
    { id: "02", name: "Transport marshrutlari", type: "DOCX · namuna", finding: snapshot.alert },
    { id: "03", name: "Saralash akti", type: "PDF · namuna", finding: "Plastik va qog‘oz oqimi kunlik rejaning asosiy qismini tashkil etdi." },
  ];
  const [selectedId, setSelectedId] = useState("01");
  const selected = documents.find(document => document.id === selectedId);
  return <section className="module-screen module-ai-screen" aria-label="AI yordamchi demo">
    <SectionIntro eyebrow="QARORNI TEZLASHTIRISH" title="Savollar va hujjatlar" detail="Operatsion savollar uchun namunaviy javoblar va tayyor hujjat xulosalari. Haqiqiy AI yoki hujjat serveri ulanmagan." right={<span className="module-live"><Sparkles size={16} /> Demo yordamchi</span>} />
    <div className="module-ai-grid"><DemoAssistant snapshot={snapshot} onSelect={id => onMap(id)} /><div className="module-ai-side"><section className="dashboard-panel module-document-panel"><div className="module-panel-head"><div><span>HUJJAT TAHLILI · DEMO</span><h3>Namuna hujjatlar</h3></div><FileText size={19} /></div><div className="module-document-list">{documents.map(document => <button key={document.id} type="button" className={selectedId === document.id ? "selected" : ""} onClick={() => setSelectedId(document.id)}><FileText size={17} /><span><strong>{document.name}</strong><small>{document.type}</small></span><ArrowRight size={15} /></button>)}</div><div className="module-document-result"><span>QISQA XULOSA</span><p>{selected.finding}</p></div></section><section className="module-ai-recommendation"><span><Sparkles size={17} /> OPERATSION TAVSIYA · NAMUNA</span><p>{snapshot.insight}</p><button type="button" onClick={() => onMap(snapshot.scenario === "peak" ? "P-112" : "TR-008")}>Xaritada tekshirish <ArrowUpRight size={15} /></button></section></div></div>
  </section>;
}

export default function DashboardModules({ activeTab, mapPanel, vehicles, points, snapshot, scenario, period, onPeriod, onMap, actions, onActions }) {
  switch (activeTab) {
    case "Jonli xarita": return <MapOperations mapPanel={mapPanel} snapshot={snapshot} onMap={onMap} />;
    case "Transport": return <TransportOperations vehicles={vehicles} snapshot={snapshot} onMap={onMap} actions={actions} onActions={onActions} />;
    case "Xodimlar": return <WorkerOperations snapshot={snapshot} onMap={onMap} actions={actions} onActions={onActions} />;
    case "Yig‘ish nuqtalari": return <CollectionOperations points={points} snapshot={snapshot} onMap={onMap} actions={actions} onActions={onActions} />;
    case "Qayta ishlash": return <ProcessingOperations snapshot={snapshot} onMap={onMap} actions={actions} onActions={onActions} />;
    case "Tahlil": return <AnalyticsOperations snapshot={snapshot} scenario={scenario} period={period} onPeriod={onPeriod} onMap={onMap} />;
    case "AI yordamchi": return <AIOperations snapshot={snapshot} onMap={onMap} />;
    default: return null;
  }
}
