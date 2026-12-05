"use client";

import { Pause, Play, RotateCcw, SkipForward } from "lucide-react";
import { demoScenarios } from "./demo-data";

export default function DemoControls({ scenario, onScenario, playing, onPlaying, tick, onStep, onReset }) {
  return <section className="demo-controls" aria-label="Demo simulyatsiya boshqaruvi">
    <div className="demo-controls-title"><span className="demo-controls-icon"><span className="live-pulse" /></span><div><strong>Operatsion simulyatsiya</strong><span>Namuna ma’lumotlar · qadam {tick}</span></div></div>
    <label className="scenario-select"><span>Ssenariy</span><select value={scenario} onChange={event => onScenario(event.target.value)}>{Object.entries(demoScenarios).map(([key, value]) => <option key={key} value={key}>{value.label}</option>)}</select></label>
    <div className="demo-controls-actions">
      <button type="button" className="simulate-primary" onClick={() => onPlaying(!playing)}>{playing ? <Pause size={15} /> : <Play size={15} />}{playing ? "Pauza" : "Boshlash"}</button>
      <button type="button" onClick={onStep} aria-label="Keyingi demo qadam" title="Keyingi demo qadam"><SkipForward size={16} /></button>
      <button type="button" onClick={onReset} aria-label="Demo holatini tiklash" title="Demo holatini tiklash"><RotateCcw size={16} /></button>
    </div>
  </section>;
}
