"use client";

import styled from "styled-components";
import { MapPin, UserRound } from "lucide-react";
import { theme } from "@/styles/theme";
import { profissionais } from "@/data/profissionais";
import { useEffect, useRef, useState } from "react";
import ModalProfissional from "@/components/ModalProfissional";
import { Profissional } from "@/data/profissionais";

const Secao = styled.section`
  width: 100%;
  padding: 48px 100px 80px;
  background-color: #ffffff;

  @media (max-width: 768px) {
    padding: 40px 24px 56px;
  }
`;

const Conteudo = styled.div`
  max-width: 1000px;
  margin: 0 auto;
`;

const Titulo = styled.h2`
  margin-bottom: 32px;
  color: ${theme.colors.text.heading};
  font-size: 28px;

  @media (max-width: 600px) {
    font-size: 24px;
  }
`;

const ListaCards = styled.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 24px;

  @media (max-width: 600px) {
    grid-template-columns: 1fr;
  }
`;

const Card = styled.article`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  padding: 28px;

  background-color: #f7fcfa;
  border: 1px solid ${theme.colors.border.divider};
  border-radius: 16px;
`;

const Avatar = styled.div`
  width: 56px;
  height: 56px;
  margin-bottom: 20px;

  display: flex;
  align-items: center;
  justify-content: center;

  background-color: #e9ebfd;
  border-radius: 50%;

  color: ${theme.colors.text.accent};
`;

const Nome = styled.h3`
  margin-bottom: 8px;
  color: ${theme.colors.text.heading};
  font-size: 20px;
`;

const Especialidade = styled.p`
  margin-bottom: 16px;
  color: ${theme.colors.text.accent};
  font-weight: 700;
`;

const Informacao = styled.p`
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 10px;

  color: ${theme.colors.text.body};
  font-size: 15px;
`;

const Modalidade = styled.span`
  margin: 8px 0 20px;
  padding: 6px 12px;

  background-color: #e9ebfd;
  border-radius: 20px;

  color: ${theme.colors.text.accent};
  font-size: 13px;
  font-weight: 700;
`;

const Botao = styled.button`
  width: 100%;
  min-height: 44px;
  margin-top: auto;

  border: none;
  border-radius: 8px;

  background-color: ${theme.colors.background.accent};
  color: ${theme.colors.text.invert};

  font-weight: 700;

  &:hover {
    background-color: ${theme.colors.background.accentHover};
  }

  &:focus-visible {
    outline: 3px solid ${theme.colors.border.focus};
    outline-offset: 3px;
  }
`;

type ResultadosBuscaProps = {
  termo: string;
  especialidade: string;
  localizacao: string;
  modalidade: string;
};

export default function ResultadosBusca({
  termo,
  especialidade,
  localizacao,
  modalidade,
}: ResultadosBuscaProps) {
  const [profissionalSelecionado, setProfissionalSelecionado] =
    useState<Profissional | null>(null);
  const botaoPerfilRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (profissionalSelecionado === null) {
      botaoPerfilRef.current?.focus();
    }
  }, [profissionalSelecionado]);

  const profissionaisFiltrados = profissionais.filter((profissional) => {
    const correspondeAoTermo =
      profissional.nome.toLowerCase().includes(termo.toLowerCase()) ||
      profissional.especialidade.toLowerCase().includes(termo.toLowerCase());

    const correspondeAEspcialidade = profissional.especialidade
      .toLowerCase()
      .includes(especialidade.toLowerCase());

    const correspondeALocalizacao = profissional.localizacao
      .toLowerCase()
      .includes(localizacao.toLowerCase());

    const correspondeAModalidade =
      modalidade === "" || profissional.modalidade === modalidade;

    return (
      correspondeAoTermo &&
      correspondeAEspcialidade &&
      correspondeALocalizacao &&
      correspondeAModalidade
    );
  });
  return (
    <Secao>
      <Conteudo>
        <Titulo>Profissionais disponíveis</Titulo>

        {profissionaisFiltrados.length > 0 ? (
          <ListaCards>
            {profissionaisFiltrados.map((profissional) => (
              <Card key={profissional.id}>
                <Avatar>
                  <UserRound size={28} />
                </Avatar>

                <Nome>{profissional.nome}</Nome>

                <Especialidade>{profissional.especialidade}</Especialidade>

                <Informacao>
                  <MapPin size={18} />
                  {profissional.localizacao}
                </Informacao>

                <Modalidade>{profissional.modalidade}</Modalidade>

                <Botao
                  type="button"
                  onClick={(event) => {
                    botaoPerfilRef.current = event.currentTarget;
                    setProfissionalSelecionado(profissional);
                  }}
                >
                  Ver perfil
                </Botao>
              </Card>
            ))}
          </ListaCards>
        ) : (
          <p role="status">
            Nenhum profissional encontrado. Tente alterar os termos da sua
            pesquisa ou os filtros.
          </p>
        )}

        {profissionalSelecionado && (
          <ModalProfissional
            profissional={profissionalSelecionado}
            onFechar={() => setProfissionalSelecionado(null)}
          />
        )}
      </Conteudo>
    </Secao>
  );
}
