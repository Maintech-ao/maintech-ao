export const site = {
  name: "MAINTECH",
  description: "Assistência automóvel, manutenção mecânica naval, fornecimento técnico e apoio operacional em Angola.",
  url: "https://maintech.ao",
  phones: ["+244 972 367 366", "+244 972 361 351"],
  email: "maintech.ao@gmail.com",
  location: "Luanda — Angola",
  socials: [
    { label: "LinkedIn", href: "https://www.linkedin.com/company/maintechangola" },
    { label: "Instagram", href: "https://www.instagram.com/maintech.ao/" },
    { label: "TikTok", href: "https://www.tiktok.com/@maintech.ao" },
  ],
  whatsapp: "https://wa.me/244972367366",
};

export type Service = { n: string; title: string; short: string; detail: string; benefits: string[]; image: string; href?: string };
export const services: Service[] = [
  { n: "01", title: "Manutenção e Reparação de Frotas", short: "Soluções de manutenção e reparação para veículos empresariais.", detail: "Apoiamos empresas na manutenção e reparação dos veículos que mantêm a sua operação em movimento, com atenção à disponibilidade e ao cuidado da frota.", benefits: ["Acompanhamento das necessidades da frota", "Intervenção orientada à continuidade operacional", "Contacto centralizado para empresas"], image: "maintech-emblem" },
  { n: "02", title: "Assistência e Reparação como Serviço", short: "Assistência e reparação automóvel disponibilizadas como serviço para empresas.", detail: "Uma solução de assistência e reparação pensada para organizações que procuram apoio automóvel dedicado, sem perder o foco na sua atividade principal.", benefits: ["Serviço orientado a organizações", "Apoio em necessidades de reparação", "Uma relação de serviço simples e directa"], image: "maintech-emblem" },
  { n: "03", title: "Revisão Mecânica", short: "Inspeção, diagnóstico e manutenção de componentes mecânicos.", detail: "A revisão mecânica ajuda a identificar necessidades de intervenção e a cuidar dos componentes dos veículos através de inspeção, diagnóstico e manutenção.", benefits: ["Inspeção de componentes mecânicos", "Diagnóstico de necessidades", "Manutenção orientada à prevenção"], image: "maintech-emblem" },
  { n: "04", title: "Funilaria e Pintura", short: "Reparação de carroçarias, recuperação de danos e pintura automóvel.", detail: "Serviços de funilaria e pintura para reparar carroçarias, recuperar danos e devolver aos veículos uma apresentação cuidada.", benefits: ["Reparação de carroçarias", "Recuperação de danos", "Pintura automóvel"], image: "maintech-emblem" },
  { n: "05", title: "Manutenção Mecânica Naval", short: "Manutenção de motores e sistemas mecânicos, fornecimento técnico e apoio operacional para o sector marítimo.", detail: "A MAINTECH propõe intervenções técnicas para embarcações, operadores marítimos e unidades industriais em Angola. O serviço cobre a avaliação, manutenção e diagnóstico de motores e sistemas auxiliares, com reparação ou substituição de componentes após diagnóstico e aprovação do cliente.", benefits: ["Manutenção preventiva e correctiva de motores principais, mediante avaliação técnica", "Inspecção de motores auxiliares e verificação de propulsão e transmissão", "Manutenção de bombas, refrigeração e equipamentos auxiliares", "Apoio no planeamento, registo de intervenções, materiais, custos e prazos"], image: "naval-port", href: "/servicos/naval" },
];

export const imageAttributions = [
  { name: "Porto de Luanda — Angola, 2015", author: "David Stanley", source: "https://commons.wikimedia.org/wiki/File:Porto_de_Luanda_-_Angola_2015.jpg", license: "CC BY 2.0", licenseUrl: "https://creativecommons.org/licenses/by/2.0/" },
  { name: "West Vencedor Rig — Luanda, 2015", author: "---=XEON=---", source: "https://commons.wikimedia.org/wiki/File:West_Vencedor_Rig_-_panoramio.jpg", license: "CC BY 3.0", licenseUrl: "https://creativecommons.org/licenses/by/3.0/" },
];

const localImageMap: Record<string, string> = { "naval-port": "/images/porto-luanda-2015.jpg", "west-vencedor": "/images/west-vencedor-luanda.jpg" };
export const imageUrl = (id: string) => localImageMap[id] ?? "/maintech-emblem.jpg";
