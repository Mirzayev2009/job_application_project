"use client";

import Link from "next/link";
import Image from "next/image";
import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowDown, ArrowRight, ArrowUpRight, Layers3, MapPinned, Recycle, Route, ScanLine, Sparkles } from "lucide-react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const stages = [
  { number: "01", title: "Yig‘ish", description: "Transport, xodim va yig‘ish nuqtalari bitta operatsion manzarada.", icon: Route },
  { number: "02", title: "Qayta ishlash", description: "Material oqimi va saralash jarayoni aniq ko‘rinadi.", icon: Recycle },
  { number: "03", title: "Yangi qiymat", description: "Natijalar hisobotga, resurs esa yangi mahsulotga aylanadi.", icon: Layers3 },
];

export default function Home() {
  const root = useRef(null);

  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add("(min-width: 641px) and (prefers-reduced-motion: no-preference)", () => {
      gsap.timeline({ defaults: { ease: "power3.out" } })
        .from(".hero-title-line", { yPercent: 105, duration: 1.15, stagger: 0.13 })
        .from(".hero-description, .hero-actions", { y: 26, autoAlpha: 0, duration: 0.8, stagger: 0.12 }, "-=0.55")
        .from(".hero-note", { y: 20, autoAlpha: 0, duration: 0.7 }, "-=0.55");
      gsap.to(".hero-photo", { yPercent: 13, scale: 1.08, ease: "none", scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true } });
      gsap.to(".orbit-visual", { y: -40, rotation: 7, ease: "none", scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true } });
      gsap.utils.toArray(".reveal-section").forEach((section) => {
        gsap.from(section, { y: 42, autoAlpha: 0, duration: 0.85, ease: "power3.out", scrollTrigger: { trigger: section, start: "top 82%", once: true } });
      });
    });
    return () => mm.revert();
  }, { scope: root });

  return (
    <main ref={root} className="site-home">
      <section className="hero" id="bosh-sahifa">
        <div className="hero-photo-wrap"><Image className="hero-photo" src="/aylana-facility.png" alt="Qayta ishlash majmuasi va yig‘ish transportining tasviriy konsepti" fill priority sizes="100vw" /></div>
        <div className="hero-shade" />
        <header className="home-header container">
          <Link href="/" className="brand brand-light" aria-label="AYLANA bosh sahifasi"><span className="brand-mark"><Recycle size={20} strokeWidth={2.5} /></span><span>aylana<span className="brand-dot">.</span></span></Link>
          <nav className="home-nav" aria-label="Asosiy navigatsiya"><a href="#yechim">Yechim</a><a href="#platforma">Platforma</a><a href="#imkoniyatlar">Imkoniyatlar</a></nav>
          <Link className="header-app-link" href="/dashboard">Platformaga o‘tish <ArrowUpRight size={16} /></Link>
        </header>
        <div className="hero-content container">
          <div className="hero-copy">
            <h1 className="hero-title"><span className="hero-title-mask"><span className="hero-title-line">Chiqindidan</span></span><span className="hero-title-mask"><span className="hero-title-line hero-title-accent">qiymatga.</span></span></h1>
            <p className="hero-description">Shahar chiqindilarini yig‘ishdan yangi mahsulotgacha — har bir harakatni ko‘radigan, tushunadigan va boshqaradigan yagona raqamli makon.</p>
            <div className="hero-actions"><Link href="/dashboard" className="button button-lime">Demoni ko‘rish <ArrowUpRight size={18} /></Link><a href="#yechim" className="button button-ghost">Yechim bilan tanishing <ArrowDown size={17} /></a></div>
          </div>
          <div className="hero-side"><div className="orbit-visual" aria-hidden="true"><span className="orbit-ring orbit-ring-one" /><span className="orbit-ring orbit-ring-two" /><span className="orbit-core"><Recycle size={31} /></span><span className="orbit-point orbit-point-one" /><span className="orbit-point orbit-point-two" /></div><div className="hero-note"><span className="hero-note-line" /><p>Yig‘ish. Saralash.<br />Qayta yaratish.</p><span className="hero-note-index">01 / 03</span></div></div>
        </div>
        <div className="hero-bottom container"><span>AYLANA / RAQAMLI EKO-TIZIM</span><span className="hero-scroll">Pastga aylantiring <ArrowDown size={15} /></span><span>DEMO KONSEPT · 2026</span></div>
      </section>

      <section className="manifesto" id="yechim"><div className="container reveal-section manifesto-inner"><div className="section-side-label"><span className="small-line" /> Vazifamiz</div><div><h2>Murakkab jarayon.<br /><em>Bitta aniq manzara.</em></h2><p>Shahar bo‘ylab harakatlanayotgan transport, ishlayotgan jamoa, to‘layotgan konteyner va qayta ishlashga ketayotgan material — hammasi bir tizimda bog‘lanadi.</p></div><div className="manifesto-decoration" aria-hidden="true"><span>360°</span><span>ko‘rinish</span></div></div></section>

      <section className="process-section" id="platforma"><div className="container reveal-section"><div className="process-heading"><h2>Bir tizim.<br />To‘liq aylanish.</h2><p>Har bir bosqichning o‘z ma’lumoti bor. Platforma ularni bir-biriga bog‘laydi.</p></div><div className="stage-grid">{stages.map(({ number, title, description, icon: Icon }) => <div className="stage" key={number}><div className="stage-top"><span>{number}</span><Icon size={25} strokeWidth={1.5} /></div><div className="stage-bottom"><h3>{title}</h3><p>{description}</p><ArrowUpRight size={19} /></div></div>)}</div></div></section>

      <section className="platform-preview" id="imkoniyatlar"><div className="container preview-layout reveal-section"><div className="preview-copy"><h2>Maydondagi harakatni<br /><em>markazdan boshqaring.</em></h2><p>Jonli xarita konsepti, transport holati, yig‘ish nuqtalari, xodimlar va operatsion signal — barchasi bitta ekran atrofida.</p><div className="preview-points"><span><MapPinned size={18} /> Hudud va marshrutlar</span><span><ScanLine size={18} /> Operatsion tahlil</span><span><Sparkles size={18} /> AI yordamchi konsepti</span></div><Link href="/dashboard" className="button button-dark">Dashboardni ochish <ArrowRight size={18} /></Link></div><div className="preview-art"><div className="preview-art-glow" /><div className="preview-window"><div className="preview-window-bar"><span /><span /><span /><b>AYLANA / OPERATSIYALAR</b></div><div className="preview-map"><div className="preview-road road-a" /><div className="preview-road road-b" /><div className="preview-road road-c" /><span className="preview-block block-a" /><span className="preview-block block-b" /><span className="preview-block block-c" /><span className="preview-block block-d" /><span className="preview-route route-a" /><span className="preview-route route-b" /><span className="preview-pin pin-a" /><span className="preview-pin pin-b" /><span className="preview-pin pin-c" /><span className="preview-map-label">TOSHKENT · HUDUD 01</span></div></div><div className="preview-float-card"><span className="live-pulse" /> Transport harakati <strong>Faol</strong></div></div></div></section>

      <footer className="home-footer"><div className="container footer-inner"><Link href="/" className="brand brand-light"><span className="brand-mark"><Recycle size={20} strokeWidth={2.5} /></span><span>aylana<span className="brand-dot">.</span></span></Link><p>Yaxshiroq kelajak — aniqroq tizimdan boshlanadi.</p><Link href="/dashboard">Demoga o‘tish <ArrowUpRight size={17} /></Link></div><div className="container footer-meta"><span>© 2026 AYLANA · Ishga ariza uchun demo konsept</span><span>Ko‘rsatilgan ma’lumotlar namuna sifatida berilgan.</span></div></footer>
    </main>
  );
}
