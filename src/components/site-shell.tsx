"use client";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ArrowRight, ChevronRight, Menu, X } from "lucide-react";

const services = [
  ["01", "Business Foundation and Strategy", "/services/business-foundation"],
  ["02", "Technology and Digital Infrastructure", "/services/technology"],
  ["03", "Branding and Marketing", "/services/branding-marketing"],
  ["04", "Finance and Accounting", "/services/finance"],
  ["05", "Sales and Communication", "/services/sales"],
  ["06", "People and Operations", "/services/people-operations"],
  ["07", "Growth and Transformation", "/services/growth"],
];
const nav = [["Who We Help", "/who-we-help"], ["How We Work", "/how-we-work"], ["About Us", "/about"], ["Insights", "/insights"]];

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 12);
    update(); window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);
  function closeOnEscape(event: React.KeyboardEvent<HTMLElement>) {
    if (event.key === "Escape") setOpen(false);
  }
  return <header className={`site-header${scrolled ? " is-scrolled" : ""}`} onKeyDown={closeOnEscape}>
    <div className="header-inner">
      <Link className="brand" href="/" aria-label="NexaLift home"><Image src="/brand/nexalift-logo.png" alt="NexaLift — We Build. We Promote. You Grow." width={615} height={506} priority /></Link>
      <nav className="nav" aria-label="Main navigation">
        <details className="nav-services" key={pathname}><summary aria-label="Open What We Do menu">What We Do</summary><div className="nav-menu"><Link href="/services"><span>ALL</span>Explore all capabilities</Link>{services.map(([number, name, href]) => <Link href={href} key={href} aria-current={pathname === href ? "page" : undefined}><span>{number}</span>{name}</Link>)}</div></details>
        {nav.map(([label, href]) => <Link href={href} key={href} aria-current={pathname === href || pathname.startsWith(`${href}/`) ? "page" : undefined} onClick={() => setOpen(false)}>{label}</Link>)}
      </nav>
      <Link className="btn header-cta" href="/contact">Let&apos;s Talk <ArrowRight size={15}/></Link>
      <button className="menu-button" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} aria-controls="mobile-navigation" onClick={() => setOpen(!open)}>{open ? <X size={21}/> : <Menu size={21}/>}</button>
      {open && <nav id="mobile-navigation" className="mobile-nav" aria-label="Mobile navigation">
        <details className="mobile-services"><summary>What We Do</summary><div><Link href="/services" onClick={() => setOpen(false)}>All capabilities</Link>{services.map(([number, name, href]) => <Link href={href} key={href} onClick={() => setOpen(false)}><span>{number}</span>{name}</Link>)}</div></details>
        {nav.map(([label, href]) => <Link href={href} key={href} aria-current={pathname === href || pathname.startsWith(`${href}/`) ? "page" : undefined}>{label}<ChevronRight size={17}/></Link>)}
        <Link className="mobile-cta" href="/contact" onClick={() => setOpen(false)}>Let&apos;s Talk <ArrowRight size={16}/></Link>
      </nav>}
    </div>
  </header>;
}

const footerGroups = [
  { title: "Capabilities", items: [["Business Foundation and Strategy", "/services/business-foundation"], ["Technology and Digital Infrastructure", "/services/technology"], ["Branding and Marketing", "/services/branding-marketing"], ["Finance and Accounting", "/services/finance"], ["Sales and Communication", "/services/sales"], ["People and Operations", "/services/people-operations"], ["Growth and Transformation", "/services/growth"]] },
  { title: "NexaLift", items: [["About Us", "/about"], ["Who We Help", "/who-we-help"], ["How We Work", "/how-we-work"], ["Our Work", "/our-work"], ["Events", "/events"], ["Careers", "/careers"]] },
  { title: "Resources", items: [["FAQs", "/faq"], ["Insights", "/insights"], ["Customer Support", "/customer-support"], ["Contact", "/contact"]] },
  { title: "Legal", items: [["Privacy", "/privacy-policy"], ["Terms", "/terms-and-conditions"], ["Cookies", "/cookie-policy"], ["Disclaimer", "/disclaimer"]] },
];

export function Footer() {
  return <footer className="footer"><div className="wrap">
    <div className="footer-grid">
      <div className="footer-brand"><Link href="/" aria-label="NexaLift home"><Image src="/brand/nexalift-logo.png" alt="NexaLift" width={615} height={506} /></Link><p>Your business growth and execution partner. Bring the idea, the ambition or the challenge. We&apos;ll help you find the way forward.</p><span className="footer-tagline">We Build. We Promote. You Grow.</span></div>
      {footerGroups.map(group => <div key={group.title}><h4>{group.title}</h4><ul>{group.items.map(([label, href]) => <li key={href}><Link href={href}>{label}</Link></li>)}</ul></div>)}
    </div>
    <div className="footer-bottom"><span>© {new Date().getFullYear()} NexaLift. All rights reserved.</span><Link href="/customer-support">Need Help? <ArrowRight size={13}/></Link></div>
  </div></footer>;
}
