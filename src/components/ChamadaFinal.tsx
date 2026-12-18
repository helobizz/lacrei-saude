import Link from "next/link";
import styled from "styled-components";
import { theme } from "@/styles/theme";

const Secao = styled.section`
  width: 100%;
  padding: 80px 24px;
  background-color: #f7fcfa;
`;

const Conteudo = styled.div`
  max-width: 800px;
  margin: 0 auto;
  text-align: center;
`;

const Titulo = styled.h2`
  margin-bottom: 20px;
  color: ${theme.colors.text.accent};
  font-size: 40px;
  line-height: 1.3;

  @media (max-width: 600px) {
    font-size: 30px;
  }
`;

const Descricao = styled.p`
  margin-bottom: 32px;
  color: ${theme.colors.text.body};
  font-size: 18px;
  line-height: 1.7;

  @media (max-width: 600px) {
    font-size: 16px;
  }
`;

const Botao = styled(Link)`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 14px 32px;

  border-radius: 8px;
  background-color: ${theme.colors.background.accent};
  color: ${theme.colors.text.invert};

  font-size: 16px;
  font-weight: 700;

  transition: background-color 0.2s;

  &:hover {
    background-color: ${theme.colors.background.accentHover};
  }

  &:focus-visible {
    outline: 3px solid ${theme.colors.border.focus};
    outline-offset: 4px;
  }
`;

export default function ChamadaFinal() {
  return (
    <Secao>
      <Conteudo>
        <Titulo>
          O cuidado que você merece começa com acolhimento.
        </Titulo>

        <Descricao>
          Encontre profissionais de saúde comprometidos com um atendimento
          respeitoso, inclusivo e acolhedor.
        </Descricao>

        <Botao href="/buscar">
          Encontrar profissionais
        </Botao>
      </Conteudo>
    </Secao>
  );
}
