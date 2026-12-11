import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Check, ClipboardCheck, Cog, Factory, Home, Building2, Settings2, Truck, Zap } from "lucide-react";
import { imageUrl } from "@/lib/site";

export const metadata = {
  title: "Grupos Geradores",
  description: "Dimensionamento, fornecimento, instalação, comissionamento e manutenção de grupos geradores para aplicações residenciais, comerciais, industriais e institucionais em Angola.",
};

const stages = [
  { number: "01", title: "Dimensionamento e Projeto", icon: Settings2, items: ["Levantamento e análise de cargas eléctricas.", "Cálculo da potência necessária (kVA/kW).", "Definição do regime de funcionamento (Standby ou Prime).", "Planeamento de ventilação, exaustão e isolamento acústico."] },
  { number: "02", title: "Fornecimento de Equipamentos", icon: Cog, items: ["Fornecimento de grupos geradores a diesel.", "Alternadores e motores de combustão.", "Quadros de Transferência Automática (QTA/ATS).", "Sistemas de armazenamento e alimentação de combustível."] },
  { number: "03", title: "Instalação e Infraestrutura", icon: Factory, items: ["Construção de bases de betão e sistemas antivibração.", "Instalação de sistemas de escape e ventilação.", "Instalações eléctricas e passagem de cabos de potência e comando.", "Sistemas de aterramento e protecção."] },
  { number: "04", title: "Comissionamento e Testes", icon: ClipboardCheck, items: ["Verificações técnicas antes do arranque.", "Testes de funcionamento e transferência automática.", "Testes com carga real ou banco de cargas.", "Verificação de tensão, frequência e temperatura.", "Formação dos operadores e entrega da documentação técnica."] },
  { number: "05", title: "Manutenção e Operação", icon: Truck, items: ["Manutenção preventiva e correctiva.", "Substituição de filtros, óleos e fluidos.", "Inspecções técnicas periódicas.", "Testes regulares de funcionamento.", "Acompanhamento técnico e assistência pós-venda."] },
];

const applications = [
  { title: "Residencial", icon: Home, text: "Energia de reserva para habitações, condomínios e serviços essenciais." },
  { title: "Comercial", icon: Building2, text: "Continuidade para escritórios, comércio, hotelaria e centros de serviços." },
  { title: "Industrial", icon: Factory, text: "Geração dimensionada para instalações produtivas e cargas industriais." },
  { title: "Institucional", icon: Zap, text: "Apoio energético para instituições e infraestruturas críticas." },
];

export default function GeneratorService() {
  return <>
    <section className="generator-hero">
      <div className="generator-hero-image"><Image src={imageUrl("generator")} alt="Grupo gerador diesel industrial instalado numa sala técnica" fill priority unoptimized sizes="100vw" /><div className="generator-image-shade" /><span className="generator-photo-caption">GRUPO GERADOR DIESEL · IMAGEM ILUSTRATIVA</span></div>
      <div className="container generator-hero-copy"><div className="eyebrow eyebrow-light"><span />Energia · Projecto · Operação</div><h1>Grupos Geradores</h1><p>Soluções completas de geração de energia para garantir continuidade, segurança e eficiência nas operações.</p><a className="button button-accent" href="#etapas">Conhecer as soluções <ArrowUpRight size={17} /></a></div>
      <span className="generator-hero-index">MAINTECH / ENERGIA</span>
    </section>

    <section className="generator-intro section"><div className="container generator-intro-grid"><div><div className="eyebrow"><span />Soluções integradas de energia</div><h2>Da análise de cargas à entrada em funcionamento.</h2></div><div><p>A Maintech disponibiliza soluções integradas em grupos geradores para aplicações residenciais, comerciais e industriais. Actuamos em todas as etapas do projecto, desde o dimensionamento técnico e fornecimento dos equipamentos até à instalação, testes, entrada em funcionamento e manutenção preventiva.</p><div className="generator-facts"><span><b>01</b> Dimensionamento técnico</span><span><b>02</b> Instalação e comissionamento</span><span><b>03</b> Manutenção e assistência</span></div></div></div></section>

    <section className="generator-stages section" id="etapas"><div className="container"><div className="generator-section-heading"><div><div className="eyebrow eyebrow-light"><span />Uma solução em cinco etapas</div><h2>Capacidade técnica em todo o ciclo do projecto.</h2></div><p>Uma abordagem coordenada para especificar, integrar e acompanhar a solução de geração de energia adequada à instalação.</p></div><div className="generator-stage-grid">{stages.map(({number,title,icon:Icon,items}) => <article className="generator-stage" key={number}><div className="generator-stage-top"><span>{number}</span><Icon size={25} strokeWidth={1.4} /></div><h3>{title}</h3><ul>{items.map(item => <li key={item}><Check size={15} />{item}</li>)}</ul></article>)}</div></div></section>

    <section className="generator-applications section"><div className="container"><div className="eyebrow"><span />Aplicações</div><h2>Energia adequada a cada <em>tipo de operação.</em></h2><div className="generator-application-grid">{applications.map(({title,icon:Icon,text},i) => <article key={title}><div className="generator-application-top"><span>0{i+1} / 04</span><Icon size={24} strokeWidth={1.4} /></div><h3>{title}</h3><p>{text}</p></article>)}</div></div></section>

    <section className="cta-band generator-cta"><div className="container cta-inner"><div><div className="eyebrow eyebrow-light"><span />MAINTECH · SOLUÇÕES DE ENERGIA</div><h2>Precisa de uma solução de energia fiável para o seu projeto?</h2><p>A nossa equipa está preparada para analisar as suas necessidades e apresentar uma solução adequada à potência e às características da sua instalação.</p></div><Link className="button button-accent" href="/orcamento">Solicitar orçamento <ArrowUpRight size={17} /></Link></div></section>

    <div className="generator-attribution">Fotografia: <a href="https://commons.wikimedia.org/wiki/File:Dieselgenerator.jpg" target="_blank" rel="noreferrer">Kees Wesselius / Wikimedia Commons</a> · Domínio público · imagem ilustrativa.</div>
  </>;
}
