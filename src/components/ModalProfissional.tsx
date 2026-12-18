"use client";

import { useEffect, useRef, useState } from "react";
import styled from "styled-components";
import Image from "next/image";
import { X, MapPin, Monitor } from "lucide-react";
import { Profissional } from "@/data/profissionais";
import { theme } from "@/styles/theme";

type ModalProfissionalProps = {
  profissional: Profissional;
  onFechar: () => void;
};

const Fundo = styled.div`
  position: fixed;
  inset: 0;
  z-index: 1000;

  display: flex;
  align-items: center;
  justify-content: center;

  padding: 24px;
  background-color: rgba(0, 0, 0, 0.55);
`;

const Janela = styled.div`
  position: relative;
  width: 100%;
  max-width: 520px;
  max-height: 90vh;
  overflow-y: auto;

  padding: 32px;
  background-color: #ffffff;
  border-radius: 16px;

  @media (max-width: 600px) {
    padding: 24px;
  }
`;

const BotaoFechar = styled.button`
  position: absolute;
  top: 16px;
  right: 16px;

  display: flex;
  align-items: center;
  justify-content: center;

  width: 40px;
  height: 40px;

  border: none;
  border-radius: 50%;
  background-color: #f0f0f0;
  color: ${theme.colors.text.heading};

  &:focus-visible {
    outline: 3px solid ${theme.colors.border.focus};
  }
`;

const Foto = styled(Image)`
  display: block;
  width: 112px;
  height: 112px;
  margin: 0 auto 20px;

  object-fit: cover;
  border-radius: 50%;
`;

const Nome = styled.h2`
  margin-bottom: 8px;
  text-align: center;
  color: ${theme.colors.text.heading};
  font-size: 26px;
`;

const Especialidade = styled.p`
  margin-bottom: 24px;
  text-align: center;
  color: ${theme.colors.text.accent};
  font-weight: 700;
`;

const Informacao = styled.p`
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 14px;

  color: ${theme.colors.text.body};
`;

const Descricao = styled.p`
  margin: 24px 0;
  color: ${theme.colors.text.body};
  line-height: 1.7;
`;

const BotaoContato = styled.button`
  width: 100%;
  min-height: 48px;

  border: none;
  border-radius: 8px;

  background-color: ${theme.colors.background.accent};
  color: #ffffff;

  font-weight: 700;

  &:hover {
    background-color: ${theme.colors.background.accentHover};
  }
`;

export default function ModalProfissional({
  profissional,
  onFechar,
}: ModalProfissionalProps) {
  const botaoFecharRef = useRef<HTMLButtonElement>(null);

  const [mostrarMensagem, setMostrarMensagem] = useState(false);

  useEffect(() => {
    const rolagemAnterior = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    botaoFecharRef.current?.focus();

    function handleTecla(event: KeyboardEvent) {
      if (event.key === "Escape") {
        onFechar();
        return;
      }

      if (event.key === "Tab") {
        const elementos = document.querySelectorAll<HTMLElement>(
          '[role="dialog"] button, [role="dialog"] a, [role="dialog"] input, [role="dialog"] select, [role="dialog"] textarea, [role="dialog"] [tabindex]:not([tabindex="-1"])',
        );

        const primeiro = elementos[0];
        const ultimo = elementos[elementos.length - 1];

        if (event.shiftKey && document.activeElement === primeiro) {
          event.preventDefault();
          ultimo?.focus();
        } else if (!event.shiftKey && document.activeElement === ultimo) {
          event.preventDefault();
          primeiro?.focus();
        }
      }
    }

    window.addEventListener("keydown", handleTecla);

    return () => {
      window.removeEventListener("keydown", handleTecla);
      document.body.style.overflow = rolagemAnterior;
    };
  }, [onFechar]);

  return (
    <Fundo onClick={onFechar}>
      <Janela
        role="dialog"
        aria-modal="true"
        aria-labelledby="titulo-modal"
        onClick={(event) => event.stopPropagation()}
      >
        <BotaoFechar
          ref={botaoFecharRef}
          type="button"
          onClick={onFechar}
          aria-label="Fechar perfil"
        >
          <X size={22} />
        </BotaoFechar>

        <Foto
          src={profissional.foto}
          alt={`Foto ilustrativa de ${profissional.nome}`}
          width={112}
          height={112}
        />

        <Nome id="titulo-modal">{profissional.nome}</Nome>

        <Especialidade>{profissional.especialidade}</Especialidade>

        <Informacao>
          <MapPin size={20} />
          {profissional.localizacao}
        </Informacao>

        <Informacao>
          <Monitor size={20} />
          Atendimento {profissional.modalidade.toLowerCase()}
        </Informacao>

        <Descricao>{profissional.descricao}</Descricao>

        <BotaoContato type="button" onClick={() => setMostrarMensagem(true)}>
          Entrar em contato
        </BotaoContato>
        {mostrarMensagem && (
          <Descricao role="status">
            Esta é uma demonstração. Os dados de contato dos profissionais não
            estão disponíveis nesta versão.
          </Descricao>
        )}
      </Janela>
    </Fundo>
  );
}
