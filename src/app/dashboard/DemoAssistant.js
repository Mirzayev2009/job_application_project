"use client";

import { useState } from "react";
import { ArrowUpRight, FileText, Send, Sparkles } from "lucide-react";
import { formatCount } from "./demo-data";

const prompts = ["Transport holati", "Bugungi yig‘im", "Hujjat tahlili"];

export default function DemoAssistant({ snapshot, onSelect }) {
  const [messages, setMessages] = useState([
    { who: "assistant", text: "Salom! Demo operatsion ma’lumotlari haqida so‘rashingiz mumkin." },
    { who: "user", text: "Bugun qaysi yo‘nalish e’tibor talab qiladi?" },
    { who: "assistant", text: "TR-008 yo‘nalishida kechikish bor. Vaziyatni xaritada tekshiring yoki transport bo‘limida qayta yo‘naltiring." },
  ]);
  const [draft, setDraft] = useState("");
  const [file, setFile] = useState(null);

  const respond = (question) => {
    const value = question.trim();
    if (!value) return;
    const lower = value.toLocaleLowerCase("uz");
    let answer;
    if (lower.includes("transport") || lower.includes("mashina")) answer = `Hozir ${snapshot.activeVehicles} ta transport faol. ${snapshot.alert}`;
    else if (lower.includes("yig‘im") || lower.includes("chiqindi")) answer = `Bugungi yig‘im ${snapshot.collected} tonna, xizmat ko‘rsatilgan nuqtalar ${formatCount(snapshot.stops)} ta.`;
    else if (lower.includes("hujjat") || lower.includes("fayl")) answer = "Fayl tanlash demo rejimida ishlaydi. Haqiqiy hujjat tahlili uchun AI xizmati ulanishi kerak.";
    else answer = `Demo tavsiya: ${snapshot.insight}`;
    setMessages(current => [...current.slice(-5), { who: "user", text: value }, { who: "assistant", text: answer }]);
    setDraft("");
  };

  return <section className="dashboard-panel focus-panel ai-chat-panel">
    <div className="panel-header"><div><h2>AI yordamchi</h2><p>Interaktiv demo suhbat · namuna javoblar</p></div><Sparkles size={19} /></div>
    <div className="chat-messages" aria-live="polite">{messages.map((message, index) =>
      <div className={`chat-bubble ${message.who}`} key={index}>{message.text}</div>
    )}</div>
    <div className="chat-prompts">{prompts.map(prompt =>
      <button type="button" key={prompt} onClick={() => respond(prompt)}>{prompt}</button>
    )}</div>
    <form className="chat-compose" onSubmit={event => { event.preventDefault(); respond(draft); }}>
      <input aria-label="AI yordamchiga savol yozing" value={draft} onChange={event => setDraft(event.target.value)} placeholder="Savolingizni yozing..." />
      <button type="submit" aria-label="Savolni yuborish" disabled={!draft.trim()}><Send size={16} /></button>
    </form>
    <label className="doc-upload"><FileText size={18}/><span><strong>Hujjatni tanlash</strong><small>{file ? `${file.name} · ${Math.ceil(file.size / 1024)} KB` : "PDF yoki DOCX · demo rejim"}</small></span><input type="file" accept=".pdf,.doc,.docx" onChange={event => setFile(event.target.files?.[0] || null)}/></label>
    <button type="button" className="chat-map-link" onClick={() => onSelect("TR-008")}>Ogohlantirishni xaritada ko‘rish <ArrowUpRight size={15} /></button>
    <p className="ai-disclaimer">Javoblar ssenariy bo‘yicha tayyorlangan. AI xizmati ulanmagan.</p>
  </section>;
}
