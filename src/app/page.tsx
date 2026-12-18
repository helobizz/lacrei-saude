import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import Sobre from "@/components/Sobre";
import Pilares from "@/components/Pilares";
import ChamadaFinal from "@/components/ChamadaFinal";

export default function Home() {
  return (
    <>
      <Header />

      <main>
        <Hero />
        <Sobre />
        <Pilares />
        <ChamadaFinal />
      </main>

      <Footer />
    </>
  );
}
