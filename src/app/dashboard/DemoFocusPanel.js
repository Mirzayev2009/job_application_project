"use client";

import { Activity, ArrowUpRight, Boxes, Factory, MapPin, Users } from "lucide-react";
import DemoAssistant from "./DemoAssistant";
import { formatCount } from "./demo-data";

const workers = [
  { initials: "AK", name: "Aziz Karimov", role: "Transport haydovchisi", area: "Yunusobod · 04", vehicle: "TR-014" },
  { initials: "DM", name: "Dilnoza M.", role: "Hudud nazoratchisi", area: "Mirzo Ulug‘bek · 02", vehicle: "TR-021" },
  { initials: "JS", name: "Javohir S.", role: "Transport haydovchisi", area: "Shayxontohur · 07", vehicle: "TR-008" },
  { initials: "BM", name: "Bekzod M.", role: "Guruh rahbari", area: "Chilonzor · 01", vehicle: "TR-032" },
];

export default function DemoFocusPanel({ activeTab, onSelect, snapshot, points }) {
  if (activeTab === "Xodimlar") return <section className="dashboard-panel focus-panel">
    <div className="panel-header"><div><h2>Maydondagi jamoalar</h2><p>Hududlar bo‘yicha navbatchilik · namuna</p></div><Users size={19} /></div>
    <div className="focus-list">{workers.map(worker => <button type="button" className="focus-row" key={worker.initials} onClick={() => onSelect(worker.vehicle)}>
      <span className="focus-avatar">{worker.initials}</span><div><strong>{worker.name}</strong><span>{worker.role}</span></div><small>{worker.area}</small>
    </button>)}</div>
    <div className="focus-summary"><span className="live-pulse" /> {snapshot.workers} xodim navbatchilikda</div>
  </section>;
  if (activeTab === "Yig‘ish nuqtalari") return <section className="dashboard-panel focus-panel">
    <div className="panel-header"><div><h2>Yig‘ish nuqtalari</h2><p>Xaritadagi namunaviy joylar</p></div><Boxes size={19} /></div>
    <div className="focus-list">{points.map(point => <button type="button" className="focus-row" key={point.id} onClick={() => onSelect(point.id)}>
      <span className="focus-avatar"><MapPin size={16}/></span><div><strong>{point.name}</strong><span>{point.type}</span></div><small>{point.status}</small>
    </button>)}</div>
    <div className="focus-summary"><span className="live-pulse" /> Nuqtani tanlab xaritada kuzating</div>
  </section>;
  if (activeTab === "Qayta ishlash") {
    const scale = snapshot.collected / 128.4;
    return <section className="dashboard-panel focus-panel">
      <div className="panel-header"><div><h2>Saralash oqimi</h2><p>Bugungi materiallar · namuna</p></div><Factory size={19} /></div>
      <div className="focus-materials">{[["Plastik", 42.8], ["Qog‘oz", 31.2], ["Metall", 18.6], ["Shisha", 14.7]].map(([name, amount]) =>
        <div key={name}><span>{name}</span><strong>{(amount * scale).toFixed(1)} t</strong></div>
      )}</div>
      <div className="output-products"><strong>Yangi mahsulot yo‘nalishlari</strong><span>Qayta ishlangan granulalar · qadoq xomashyosi</span></div>
      <button type="button" className="focus-action" onClick={() => onSelect("F-01")}>Majmuani xaritada ko‘rish <ArrowUpRight size={15}/></button>
    </section>;
  }
  if (activeTab === "Tahlil") return <section className="dashboard-panel focus-panel">
    <div className="panel-header"><div><h2>Tezkor tahlil</h2><p>Joriy demo ssenariysi</p></div><Activity size={19} /></div>
    <div className="focus-metrics"><div><strong>{snapshot.efficiency}%</strong><span>Marshrut bajarilishi</span></div><div><strong>{formatCount(snapshot.stops)}</strong><span>Yig‘ish nuqtalari</span></div><div><strong>{snapshot.collected} t</strong><span>Bugungi yig‘im</span></div></div>
    <div className="focus-summary"><span className="live-pulse" /> Qadam yangilanganda ma’lumot ham yangilanadi</div>
  </section>;
  if (activeTab === "AI yordamchi") return <DemoAssistant snapshot={snapshot} onSelect={onSelect} />;
  return null;
}
