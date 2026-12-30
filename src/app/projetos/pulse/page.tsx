import type { Metadata } from "next";
import { Bricolage_Grotesque } from "next/font/google";
import { Pulse } from "@/components/pulse/Pulse";
import "./pulse.css";

// a mesma família do site, aqui com os eixos de largura e tamanho óptico
const bricolage = Bricolage_Grotesque({
  variable: "--font-pulse",
  subsets: ["latin"],
  axes: ["opsz", "wdth"],
  display: "swap",
});

const title = "PULSE, estudo de caso de produção de eventos | Leko Sarmento";
const description =
  "Projeto autoral fictício. Um festival para 5 mil pessoas, do desenho técnico à visualização 3D, com experiência em produção de eventos e apoio de inteligência artificial.";

export const metadata: Metadata = {
  title,
  description,
  keywords: ["produção de eventos", "produção executiva", "festival", "planta técnica", "visualização 3D", "Leko Sarmento"],
  alternates: { canonical: "/projetos/pulse" },
  openGraph: {
    title,
    description,
    url: "/projetos/pulse",
    siteName: "Leko Sarmento",
    images: [{ url: "/images/pulse/og.jpg", width: 1200, height: 630, alt: "Render noturno do palco do PULSE, projeto fictício" }],
    locale: "pt_BR",
    type: "article",
  },
  twitter: { card: "summary_large_image", title, description, images: ["/images/pulse/og.jpg"] },
};

export default function PaginaPulse() {
  return (
    <div className={bricolage.variable}>
      <Pulse />
    </div>
  );
}
