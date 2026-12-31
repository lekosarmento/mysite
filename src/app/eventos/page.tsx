import type { Metadata } from "next";
import { Eventos } from "@/components/eventos/Eventos";
import { INICIO_CARREIRA } from "@/lib/eventos/dados";
import "./eventos.css";

const title = "Leko Sarmento | Produção Executiva de Eventos";
const description = `${new Date().getFullYear() - INICIO_CARREIRA} anos de experiência em produção de eventos, festivais, shows, gestão de operações e contratação artística.`;
const og = { url: "/images/trajetoria/og.jpg", width: 1200, height: 630, alt: "Leko nos bastidores do Esse Dia Foi Gréa, de frente para o palco" };

export const metadata: Metadata = {
  title,
  description,
  keywords: ["produção executiva", "produção de eventos", "festivais", "shows", "contratação artística", "Leko Sarmento"],
  alternates: { canonical: "/eventos" },
  openGraph: { title, description, url: "/eventos", siteName: "Leko Sarmento", images: [og], locale: "pt_BR", type: "profile" },
  twitter: { card: "summary_large_image", title, description, images: [og.url] },
};

export default function PaginaEventos() {
  return <Eventos />;
}
