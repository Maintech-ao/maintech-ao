"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { Brand } from "@/components/brand";

const links = [
  { href: "/servicos", label: "Serviços" },
  { href: "/servicos/naval", label: "Sector naval" },
  { href: "/servicos/grupos-geradores", label: "Grupos geradores" },
  { href: "/sobre", label: "A empresa" },
  { href: "/contactos", label: "Contactos" },
];

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  return <header className="site-header">
    <div className="header-topline"><div><span className="status-dot" /> MAINTECH <span className="topline-divider">/</span> SOLUÇÕES TÉCNICAS EM ANGOLA</div><a href="tel:+244972367366">LUANDA <span>·</span> +244 972 367 366</a></div>
    <div className="header-inner"><Brand /><div className="header-descriptor">ENGENHARIA<br /><span>E MANUTENÇÃO</span></div><button className="mobile-toggle" aria-label={open ? "Fechar menu" : "Abrir menu"} aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button><nav className={`main-nav ${open ? "is-open" : ""}`} aria-label="Navegação principal">{links.map(x => <Link key={x.href} onClick={() => setOpen(false)} className={pathname === x.href || (x.href === "/servicos" && pathname === "/servicos") ? "active" : ""} href={x.href}>{x.label}</Link>)}<Link className="nav-cta" href="/orcamento" onClick={() => setOpen(false)}>Fale connosco <ArrowUpRight size={16} /></Link></nav></div>
  </header>;
}
