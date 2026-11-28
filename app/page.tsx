import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowRight, ArrowUpRight, Check, Cog, Gauge, ShieldCheck, Ship, Wrench } from "lucide-react";
import { services, imageUrl, site } from "@/lib/site";

export const metadata = { title: "Soluções técnicas em Angola", description: site.description };
const icons = [Wrench, Cog, Gauge, ShieldCheck, Ship];

export default function Home() {
  return <>
    <section className="hero hero-redesign">
      <Image className="hero-image" src={imageUrl("naval-port")} alt="Vista do Porto de Luanda, fotografia ilustrativa" fill priority sizes="100vw" />
      <div className="hero-shade" />
      <div className="hero-grid-lines" aria-hidden="true" />
      <div className="hero-content container">
        <div className="hero-kicker"><span className="hero-kicker-line" /> ENGENHARIA · MANUTENÇÃO · OPERAÇÃO</div>
        <h1>Operações fortes.<br /><em>Respostas técnicas.</em></h1>
        <p>Assistência e manutenção para empresas que mantêm Angola em movimento — em terra, no mar e na indústria.</p>
        <div className="hero-actions"><Link className="button button-accent" href="/servicos">Descobrir a MAINTECH <ArrowUpRight size={17} /></Link><Link className="hero-scroll-link" href="#maintech-intro"><span>Descer para explorar</span><ArrowDown size={15} /></Link></div>
      </div>
      <div className="hero-side-note">LUANDA, ANGOLA <span>·</span> IMAGEM ILUSTRATIVA</div>
      <div className="hero-bottomline"><span>MAINTECH — SOLUCIONAMOS PROBLEMAS</span><span>01 <i /> 04</span></div>
    </section>

    <section className="sector-ribbon" aria-label="Sectores de actuação"><div className="sector-ribbon-label">SECTORES</div><div>01 <b>Automóvel</b></div><div>02 <b>Marítimo</b></div><div>03 <b>Industrial</b></div><Link href="/servicos">Ver áreas de serviço <ArrowUpRight size={15} /></Link></section>

    <section className="intro section" id="maintech-intro"><div className="container intro-grid"><div className="intro-heading"><div className="eyebrow"><span />01 — Quem somos</div><h2>O trabalho não pode parar. A <em>resposta começa aqui.</em></h2></div><div className="intro-copy"><p>A MAINTECH presta assistência mecânica, fornece materiais técnicos e acompanha operações empresariais a partir de Luanda. Uma equipa próxima, preparada para responder a necessidades concretas em diferentes sectores.</p><Link className="text-link" href="/sobre">Conhecer a empresa <ArrowRight size={16} /></Link><div className="intro-stamp"><span>MT</span><small>MAINTECH<br />LUANDA · AO</small></div></div></div></section>

    <section className="services-section section"><div className="container"><div className="section-heading"><div><div className="eyebrow eyebrow-light"><span />02 — O que fazemos</div><h2>Um centro técnico.<br /><em>Várias frentes de operação.</em></h2></div><p className="section-heading-note">Soluções orientadas à realidade de cada empresa, veículo, embarcação e unidade operacional.</p></div><div className="service-grid">{services.map((service, i) => { const Icon = icons[i]; return <Link className="service-card" href={service.href ?? "/servicos"} key={service.n}><div className="service-top"><span>{service.n} / 0{i + 1}</span><Icon size={24} strokeWidth={1.35} /></div><h3>{service.title}</h3><p>{service.short}</p><span className="card-arrow"><ArrowUpRight size={18} /></span></Link>; })}</div><div className="services-bottomline"><span>APOIO TÉCNICO EM ANGOLA</span><Link href="/servicos">Ver todos os serviços <ArrowUpRight size={15} /></Link></div></div></section>

    <section className="naval-feature naval-redesign"><div className="naval-photo-panel"><Image src="/images/maintech-vessel.jpeg" alt="Embarcação de apoio marítimo no mar" fill sizes="(max-width: 760px) 100vw, 58vw" /><span className="naval-photo-label">OPERAÇÃO MARÍTIMA · MAINTECH</span><span className="naval-photo-index">03 / 04</span></div><div className="naval-feature-copy"><div className="eyebrow"><span />03 — Sector marítimo</div><h2>Condições técnicas para uma operação <em>segura e contínua.</em></h2><p>Manutenção preventiva e correctiva, inspecção de motores e sistemas auxiliares, fornecimento técnico sob consulta e acompanhamento operacional para o sector marítimo.</p><div className="naval-spec-list"><span><Check size={14} /> Motores e sistemas auxiliares</span><span><Check size={14} /> Propulsão, transmissão e bombas</span><span><Check size={14} /> Fornecimento e segurança operacional</span></div><Link className="text-link" href="/servicos/naval">Explorar soluções navais <ArrowRight size={16} /></Link></div></section>

    <section className="why-section section"><div className="container why-grid"><div className="why-image-wrap"><Image src={imageUrl("naval-port")} alt="Porto de Luanda, fotografia ilustrativa" fill sizes="(max-width: 760px) 100vw, 50vw" /><span className="image-note">PRESENÇA LOCAL · LUANDA</span></div><div className="why-copy"><div className="eyebrow"><span />04 — Como trabalhamos</div><h2>Clareza técnica. <em>Compromisso operacional.</em></h2><p>Começamos por compreender a necessidade, definimos o âmbito de intervenção e apresentamos soluções com comunicação transparente ao longo do serviço.</p><ul className="check-list"><li><Check />Avaliação orientada ao contexto de cada operação</li><li><Check />Propostas e fornecimento sob consulta</li><li><Check />Acompanhamento conforme o serviço contratado</li></ul><Link className="text-link" href="/sobre">A nossa abordagem <ArrowRight size={16} /></Link></div></div></section>

    <section className="cta-band"><div className="container cta-inner"><div><div className="eyebrow eyebrow-light"><span />MAINTECH · LUANDA</div><h2>Vamos pôr a sua operação em movimento?</h2><p>Conte-nos sobre o desafio técnico da sua empresa.</p></div><Link className="button button-accent" href="/orcamento">Iniciar conversa <ArrowUpRight size={17} /></Link></div></section>
  </>;
}
