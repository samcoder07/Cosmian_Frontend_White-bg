"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ArrowUpRight, ChevronDown, Menu, Moon, Sun, X } from "lucide-react";
import { industries, navigation, serviceMenus, solutions, dropdownNames } from "@/data/site";

function ThemeToggle() {
  function toggle() {
    const root = document.documentElement;
    const theme = root.dataset.theme === "dark" ? "light" : "dark";
    root.dataset.theme = theme;
    try {
      localStorage.setItem("cosmian-theme", theme);
    } catch {
      // The current page can still switch themes when storage is disabled.
    }
  }

  return (
    <button className="theme-toggle" type="button" onClick={toggle}>
      <span className="to-dark" title="Switch to dark mode"><Moon size={19} aria-hidden="true" /><span>Switch to dark mode</span></span>
      <span className="to-light" title="Switch to light mode"><Sun size={20} aria-hidden="true" /><span>Switch to light mode</span></span>
    </button>
  );
}

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState<string | null>(null);
  const [mobile, setMobile] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll(); window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  useEffect(() => {
    const onEscape = (event: KeyboardEvent) => { if (event.key === "Escape") { setOpen(null); setMobile(false); } };
    window.addEventListener("keydown", onEscape);
    return () => window.removeEventListener("keydown", onEscape);
  }, []);
  useEffect(() => { document.body.style.overflow = mobile ? "hidden" : ""; return () => { document.body.style.overflow = ""; }; }, [mobile]);
  return <header className={`site-header ${scrolled ? "is-scrolled" : ""}`} onClick={e => { if ((e.target as HTMLElement).closest("a")) { setOpen(null); setMobile(false); } }} onKeyDown={e => { if (e.key === "Escape") { setOpen(null); setMobile(false); } }}>
    <div className="container header-row">
      <Link className="brand" href="/" aria-label="COSMIAN TECHNOLOGIES home"><span className="brand-mark" aria-hidden="true">C</span><span className="brand-type"><strong>COSMIAN</strong><small>TECHNOLOGIES</small></span></Link>
      <nav className="desktop-nav" aria-label="Main navigation" onMouseLeave={() => setOpen(null)}>
        {navigation.map(([label, href]) => dropdownNames.includes(label) ? <div className="nav-item" key={label} onMouseEnter={() => setOpen(label)}>
          <Link href={href} className={`nav-link ${pathname === href || pathname.startsWith(href + "/") ? "active" : ""}`} onFocus={() => setOpen(label)}>{label}</Link>
          <button className="nav-chevron" aria-label={`Toggle ${label} menu`} aria-expanded={open === label} onClick={() => setOpen(open === label ? null : label)}><ChevronDown size={13}/></button>
        </div> : <Link key={label} className={`nav-link ${pathname === href ? "active" : ""}`} href={href} onMouseEnter={() => setOpen(null)}>{label}</Link>)}
        {open && <div className={`mega-menu ${open === "Services" ? "mega-wide" : ""}`} onMouseEnter={() => setOpen(open)}>
          <div className="mega-head"><span>{open === "Services" ? "What we do" : open === "Solutions" ? "How we can help" : "Where we work"}</span><Link href={open === "Services" ? "/services" : open === "Solutions" ? "/solutions" : "/industries"}>Explore all <ArrowUpRight size={15}/></Link></div>
          {open === "Services" ? <div className="mega-columns">{serviceMenus.map(group => <div key={group.title}><Link className="mega-title" href={group.href}>{group.title}</Link>{group.links.map(link => <Link key={link} href={group.href}>{link}</Link>)}</div>)}</div> : <div className="mega-list">{(open === "Solutions" ? solutions : industries.map(i => i.menu)).map((item, index) => <Link key={item} href={open === "Solutions" ? `/solutions#solution-${index + 1}` : `/industries#industry-${index + 1}`}>{item}<ArrowUpRight size={14}/></Link>)}</div>}
          <Link className="mega-cta" href="/contact">Discuss Your Project <ArrowUpRight size={16}/></Link>
        </div>}
      </nav>
      <ThemeToggle />
      <Link className="button button-primary header-cta" href="/contact">Let&apos;s Talk <ArrowUpRight size={17}/></Link>
      <button className="mobile-toggle" aria-label={mobile ? "Close menu" : "Open menu"} aria-expanded={mobile} onClick={() => setMobile(!mobile)}>{mobile ? <X/> : <Menu/>}</button>
    </div>
    <div className={`mobile-panel ${mobile ? "open" : ""}`} aria-hidden={!mobile} inert={!mobile}><nav aria-label="Mobile navigation">{navigation.map(([label, href]) => <div className="mobile-nav-group" key={label}><div className="mobile-nav-row"><Link href={href}>{label}</Link>{dropdownNames.includes(label) && <button aria-label={`Toggle ${label} submenu`} aria-expanded={open === label} onClick={() => setOpen(open === label ? null : label)}><ChevronDown size={18}/></button>}</div>{open === label && <div className="mobile-subnav">{label === "Services" ? serviceMenus.map(g => <Link key={g.title} href={g.href}>{g.title}</Link>) : label === "Solutions" ? solutions.map((s,i) => <Link key={s} href={`/solutions#solution-${i+1}`}>{s}</Link>) : industries.map((s,i) => <Link key={s.title} href={`/industries#industry-${i+1}`}>{s.menu}</Link>)}</div>}</div>)}</nav><Link className="button button-primary" href="/contact">Let&apos;s Talk <ArrowUpRight size={16}/></Link></div>
  </header>;
}
