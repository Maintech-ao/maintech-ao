import { MessageCircle } from "lucide-react"; import { site } from "@/lib/site";
export function WhatsApp() { return <a className="whatsapp-float" href={site.whatsapp} target="_blank" rel="noreferrer" aria-label="Contactar a MAINTECH pelo WhatsApp"><MessageCircle size={23} /></a>; }
