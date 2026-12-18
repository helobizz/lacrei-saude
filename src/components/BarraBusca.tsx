"use client";

import styled from "styled-components";
import { Search } from "lucide-react";
import { theme } from "@/styles/theme";

const Secao = styled.section`
  width: 100%;
  padding: 32px 100px 64px;
  background-color: #f7fcfa;

  @media (max-width: 768px) {
    padding: 24px 24px 48px;
  }
`;

const Formulario = styled.form`
  max-width: 1000px;
  margin: 0 auto;
  padding: 24px;

  display: flex;
  gap: 16px;

  background-color: ${theme.colors.background.default};
  border-radius: 12px;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.08);

  @media (max-width: 600px) {
    flex-direction: column;
    padding: 20px;
  }
`;

const CampoContainer = styled.div`
  flex: 1;
  display: flex;
  align-items: center;
  gap: 12px;

  padding: 0 16px;
  border: 1px solid ${theme.colors.border.disabled};
  border-radius: 8px;

  &:focus-within {
    border-color: ${theme.colors.border.focus};
    outline: 2px solid ${theme.colors.border.focus};
    outline-offset: 2px;
  }
`;

const Campo = styled.input`
  width: 100%;
  min-height: 48px;
  border: none;
  outline: none;

  color: ${theme.colors.text.body};
  background: transparent;
  font-size: 14px;
`;

const Botao = styled.button`
  min-height: 48px;
  padding: 0 28px;

  border: none;
  border-radius: 8px;

  background-color: ${theme.colors.background.accent};
  color: ${theme.colors.text.invert};

  font-size: 16px;
  font-weight: 700;

  &:hover {
    background-color: ${theme.colors.background.accentHover};
  }

  &:focus-visible {
    outline: 3px solid ${theme.colors.border.focus};
    outline-offset: 3px;
  }

  @media (max-width: 600px) {
    width: 100%;
  }
`;

type BarraBuscaProps = {
  termo: string;
  setTermo: (valor: string) => void;
};

export default function BarraBusca({ termo, setTermo }: BarraBuscaProps) {
  function handleBusca(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
  }

  return (
    <Secao>
      <Formulario onSubmit={handleBusca}>
        <CampoContainer>
          <Search size={20} color={theme.colors.text.accent} />

          <Campo
            type="search"
            placeholder="Digite um nome ou especialidade"
            value={termo}
            onChange={(event) => setTermo(event.target.value)}
            aria-label="Pesquisar por nome ou especialidade"
          />
        </CampoContainer>

        <Botao type="submit">Buscar</Botao>
      </Formulario>
    </Secao>
  );
}
