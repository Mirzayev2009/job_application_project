"use client";

import { ArrowUpRight, ChevronDown, Factory, ShieldCheck, Sparkles } from "lucide-react";

function TrendChart({ scenario, period, tick }) {
  const factor = scenario === "peak" ? 7 : scenario === "alert" ? -6 : 0;
  const values = Array.from({ length: 14 }, (_, index) =>
    48 + index * 3 + Math.sin(index * (period === 7 ? 1.5 : .9)) * 7 + factor + tick * .8
  );
  const points = values.map((value, index) => `${index * 28},${Math.max(8, 105 - value)}`).join(" ");
  return <div className="trend-chart"><svg viewBox="0 0 364 108" preserveAspectRatio="none" role="img" aria-label={`${period} kunlik yig‘ish samaradorligi grafigi`}>
    <path d="M0 85H364M0 50H364M0 15H364" stroke="#e8ece5" strokeWidth="1" strokeDasharray="3 5" />
    <polyline points={points} fill="none" stroke="#78a443" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
    <path d={`M${points.replaceAll(" ", " L")} L364 108 L0 108Z`} fill="url(#demoChartGradient)" opacity=".35" />
    <defs><linearGradient id="demoChartGradient" x1="0" x2="0" y1="0" y2="1"><stop stopColor="#a8ce72" /><stop offset="1" stopColor="#fff" /></linearGradient></defs>
  </svg><div><span>{period === 7 ? "01 DEK" : "01 NOY"}</span><span>{period === 7 ? "03 DEK" : "15 NOY"}</span><span>05 DEK</span></div></div>;
}

export default function DashboardInsights({ snapshot, scenario, tick, period, onPeriod, onSelect, onNav }) {
  const scale = snapshot.collected / 128.4;
  const materials = [
    { name: "Plastik", amount: 42.8, width: 78, color: "#8eb95a" },
    { name: "Qog‘oz", amount: 31.2, width: 61, color: "#b6ca76" },
    { name: "Metall", amount: 18.6, width: 44, color: "#c7a46d" },
  ];
  const focusId = scenario === "peak" ? "P-112" : "TR-008";
  return <div className="dashboard-bottom-grid">
    <section className="dashboard-panel analytics-panel">
      <div className="panel-header"><div><h2>Yig‘ish samaradorligi</h2><p>So‘nggi kunlardagi namuna dinamikasi</p></div><button type="button" className="chart-period" onClick={() => onPeriod(period === 7 ? 30 : 7)} aria-label="Grafik davrini almashtirish">{period} kun <ChevronDown size={14} /></button></div>
      <div className="analytics-number"><strong>{snapshot.efficiency}%</strong><span><ArrowUpRight size={15} /> {snapshot.delta}</span></div>
      <TrendChart scenario={scenario} period={period} tick={tick} />
    </section>
    <section className="dashboard-panel processing-panel">
      <div className="panel-header"><div><h2>Material oqimi</h2><p>Bugungi qayta ishlash holati</p></div><Factory size={19} /></div>
      {materials.map(material => <div className="material-row" key={material.name}><span>{material.name}</span><strong>{(material.amount * scale).toFixed(1)} t</strong><div><i style={{ width: `${Math.min(98, material.width * scale)}%`, background: material.color }} /></div></div>)}
      <button type="button" className="material-foot" onClick={() => onNav("Qayta ishlash")}>Saralash majmuasi faol <span><ShieldCheck size={15} /> Batafsil ko‘rish</span></button>
    </section>
    <section className="dashboard-panel insight-panel">
      <div className="insight-icon"><Sparkles size={20} /></div><span>AI TAHLIL · DEMO</span>
      <h2>Keyingi eng yaxshi harakat</h2><p>{snapshot.insight}</p>
      <button type="button" onClick={() => { onSelect(focusId); onNav("Jonli xarita"); }}>Xaritada ko‘rish <ArrowUpRight size={16} /></button>
      <div className="insight-decoration" aria-hidden="true"><Sparkles size={95} strokeWidth={.6} /></div>
    </section>
  </div>;
}
