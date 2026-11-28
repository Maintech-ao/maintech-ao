import Link from "next/link";
import { ArrowUpRight, Instagram, Linkedin, MapPin, Phone, Mail } from "lucide-react";
import { Brand } from "@/components/brand";
import { services, site } from "@/lib/site";

const socialIcons = [Linkedin, Instagram, null];

export function Footer() {
  return <footer className="site-footer">
    <div className="footer-hero"><div className="footer-hero-inner"><div><small>UM PARCEIRO TÉCNICO EM ANGOLA</small><h2>O próximo passo<br /><em>começa em conversa.</em></h2></div><Link className="button button-accent" href="/orcamento">Fale com a MAINTECH <ArrowUpRight size={16} /></Link></div></div>
    <div className="footer-main">
      <div className="footer-about"><Brand light /><p>{site.description}</p><div className="social-links">{site.socials.map((s, i) => { const Icon = socialIcons[i]; return <a key={s.label} href={s.href} aria-label={s.label} target="_blank" rel="noreferrer">{Icon ? <Icon size={17} /> : <span className="tiktok-icon">♪</span>}</a>; })}</div></div>
      <div><h3>Navegação</h3><ul><li><Link href="/">Início</Link></li><li><Link href="/sobre">Sobre nós</Link></li><li><Link href="/servicos">Serviços</Link></li><li><Link href="/contactos">Contactos</Link></li><li><Link href="/orcamento">Solicitar orçamento</Link></li></ul></div>
      <div><h3>Serviços</h3><ul>{services.map(s => <li key={s.n}><Link href={s.href ?? "/servicos"}>{s.title}</Link></li>)}</ul></div>
      <div className="footer-contact"><h3>Fale connosco</h3>{site.phones.map(p => <a key={p} href={`tel:${p.replaceAll(" ", "")}`}><Phone size={15} />{p}</a>)}<a href={`mailto:${site.email}`}><Mail size={15} />{site.email}</a><span><MapPin size={15} />{site.location}</span></div>
    </div>
    <div className="footer-bottom"><span>© {new Date().getFullYear()} MAINTECH. Todos os direitos reservados.</span><Link href="/orcamento">Vamos conversar <ArrowUpRight size={14} /></Link></div>
  </footer>;
}
