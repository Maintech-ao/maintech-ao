export const site = {
  name: "MAINTECH",
  description: "Assistência automóvel, manutenção mecânica naval e soluções completas de grupos geradores para operações em Angola.",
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
  { n: "01", title: "Manutenção de frota", short: "Soluções de manutenção e reparação para frotas empresariais.", detail: "Apoiamos empresas na manutenção e reparação dos veículos que mantêm a sua operação em movimento, com atenção à disponibilidade e ao cuidado da frota.", benefits: ["Acompanhamento das necessidades da frota", "Intervenção orientada à continuidade operacional", "Contacto centralizado para empresas"], image: "frota-maintech" },
  { n: "02", title: "Engenharia marítima", short: "Manutenção de motores, sistemas mecânicos e apoio técnico para operações marítimas.", detail: "A MAINTECH propõe intervenções técnicas para embarcações, operadores marítimos e unidades industriais em Angola. O serviço cobre a avaliação, manutenção e diagnóstico de motores e sistemas auxiliares, com reparação ou substituição de componentes após diagnóstico e aprovação do cliente.", benefits: ["Manutenção preventiva e correctiva de motores principais, mediante avaliação técnica", "Inspecção de motores auxiliares e verificação de propulsão e transmissão", "Manutenção de bombas, refrigeração e equipamentos auxiliares", "Apoio no planeamento, registo de intervenções, materiais, custos e prazos"], image: "naval-port", href: "/servicos/naval" },
  { n: "03", title: "Grupo geradores", short: "Projecto, fornecimento, instalação e manutenção de grupos geradores.", detail: "Soluções integradas em grupos geradores para aplicações residenciais, comerciais e industriais. Actuamos em todas as etapas do projecto, desde o dimensionamento técnico e fornecimento dos equipamentos até à instalação, testes, entrada em funcionamento e manutenção preventiva.", benefits: ["Dimensionamento técnico e definição do regime de funcionamento", "Fornecimento de grupos geradores, QTA/ATS e sistemas de combustível", "Instalação, comissionamento, testes e formação de operadores", "Manutenção preventiva e correctiva e assistência pós-venda"], image: "gerador-maintech", href: "/servicos/grupos-geradores" },
];

export const imageAttributions = [
  { name: "Porto de Luanda — Angola, 2015", author: "David Stanley", source: "https://commons.wikimedia.org/wiki/File:Porto_de_Luanda_-_Angola_2015.jpg", license: "CC BY 2.0", licenseUrl: "https://creativecommons.org/licenses/by/2.0/" },
  { name: "West Vencedor Rig — Luanda, 2015", author: "---=XEON=---", source: "https://commons.wikimedia.org/wiki/File:West_Vencedor_Rig_-_panoramio.jpg", license: "CC BY 3.0", licenseUrl: "https://creativecommons.org/licenses/by/3.0/" },
];

const localImageMap: Record<string, string> = { "naval-port": "/images/porto-luanda-2015.jpg", "west-vencedor": "/images/west-vencedor-luanda.jpg", "frota-maintech": "/images/frota-maintech.jpeg", "gerador-maintech": "/images/gerador-maintech.jpeg", "generator": "https://commons.wikimedia.org/wiki/Special:FilePath/Dieselgenerator.jpg?width=1600" };
export const imageUrl = (id: string) => localImageMap[id] ?? "/maintech-emblem.jpg";
