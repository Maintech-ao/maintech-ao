import Link from "next/link";
import Image from "next/image";
export function Brand({ light = false }: { light?: boolean }) {
  return <Link href="/" aria-label="MAINTECH — Solucionamos problemas — Início" className={`brand ${light ? "brand-light" : ""}`}><Image className="brand-full-logo" src="/maintech-logo-transparent.png" alt="MAINTECH — Solucionamos problemas" width={461} height={461} priority sizes="(max-width: 760px) 58px, 74px" /></Link>;
}
