import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { MestraMulheres } from "@/components/MestraMulheres";
import { Saberes } from "@/components/Saberes";
import { Direitos } from "@/components/Direitos";
import { Frentes } from "@/components/Frentes";
import { Colabore } from "@/components/Colabore";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main id="conteudo">
        <Hero />
        <MestraMulheres />
        <Saberes />
        <Direitos />
        <Frentes />
        <Colabore />
      </main>
      <Footer />
    </>
  );
}
