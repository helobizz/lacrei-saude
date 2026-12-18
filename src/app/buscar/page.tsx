"use client";

import { useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ApresentacaoBusca from "@/components/ApresentacaoBusca";
import BarraBusca from "@/components/BarraBusca";
import FiltrosBusca from "@/components/FiltrosBusca";
import ResultadosBusca from "@/components/ResultadosBusca";

export default function Buscar() {
  const [termo, setTermo] = useState("");
  const [especialidade, setEspecialidade] = useState("");
  const [localizacao, setLocalizacao] = useState("");
  const [modalidade, setModalidade] = useState("");

  return (
    <>
      <Header />

      <main>
        <ApresentacaoBusca />
        <BarraBusca termo={termo} setTermo={setTermo} />
        <FiltrosBusca
          especialidade={especialidade}
          setEspecialidade={setEspecialidade}
          localizacao={localizacao}
          setLocalizacao={setLocalizacao}
          modalidade={modalidade}
          setModalidade={setModalidade}
        />
        <ResultadosBusca
          termo={termo}
          especialidade={especialidade}
          localizacao={localizacao}
          modalidade={modalidade}
        />
      </main>

      <Footer />
    </>
  );
}
