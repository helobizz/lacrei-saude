"use client";

import styled from "styled-components";
import { theme } from "@/styles/theme";

const Secao = styled.section`
  width: 100%;
  padding: 0 100px 64px;
  background-color: #f7fcfa;

  @media (max-width: 768px) {
    padding: 0 24px 48px;
  }
`;

const Conteudo = styled.div`
  max-width: 1000px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 16px;
  }
`;

const CampoGrupo = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

const Label = styled.label`
  color: ${theme.colors.text.heading};
  font-size: 15px;
  font-weight: 700;
`;

const Campo = styled.input`
  width: 100%;
  min-height: 48px;
  padding: 0 14px;

  border: 1px solid ${theme.colors.border.disabled};
  border-radius: 8px;
  background-color: ${theme.colors.background.default};

  color: ${theme.colors.text.body};
  font-size: 15px;

  &:focus-visible {
    outline: 2px solid ${theme.colors.border.focus};
    outline-offset: 2px;
  }
`;

const Selecao = styled.select`
  width: 100%;
  min-height: 48px;
  padding: 0 14px;

  border: 1px solid ${theme.colors.border.disabled};
  border-radius: 8px;
  background-color: ${theme.colors.background.default};

  color: ${theme.colors.text.body};
  font-size: 15px;

  &:focus-visible {
    outline: 2px solid ${theme.colors.border.focus};
    outline-offset: 2px;
  }
`;

type FiltrosBuscaProps = {
  especialidade: string;
  setEspecialidade: (valor: string) => void;
  localizacao: string;
  setLocalizacao: (valor: string) => void;
  modalidade: string;
  setModalidade: (valor: string) => void;
};

export default function FiltrosBusca({
  especialidade,
  setEspecialidade,
  localizacao,
  setLocalizacao,
  modalidade,
  setModalidade,
}: FiltrosBuscaProps) {
  return (
    <Secao>
      <Conteudo>
        <CampoGrupo>
          <Label htmlFor="especialidade">Especialidade</Label>
          <Campo
            id="especialidade"
            type="text"
            placeholder="Ex.: Psicologia"
            value={especialidade}
            onChange={(event) => setEspecialidade(event.target.value)}
          />
        </CampoGrupo>

        <CampoGrupo>
          <Label htmlFor="localizacao">Localização</Label>
          <Campo
            id="localizacao"
            type="text"
            placeholder="Cidade ou região"
            value={localizacao}
            onChange={(event) => setLocalizacao(event.target.value)}
          />
        </CampoGrupo>

        <CampoGrupo>
          <Label htmlFor="modalidade">Modalidade</Label>
          <Selecao
            id="modalidade"
            value={modalidade}
            onChange={(event) => setModalidade(event.target.value)}
          >
            <option value="">Todas as modalidades</option>
            <option value="Presencial">Presencial</option>
            <option value="Online">Online</option>
          </Selecao>
        </CampoGrupo>
      </Conteudo>
    </Secao>
  );
}
