import styled from "styled-components";
import { theme } from "@/styles/theme";

const Secao = styled.section`
  width: 100%;
  padding: 64px 100px 48px;
  background-color: #F7FCFA;

  @media (max-width: 768px) {
    padding: 48px 24px 40px;
  }
`;

const Conteudo = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  text-align: center;
`;

const Titulo = styled.h1`
  margin-bottom: 16px;
  color: ${theme.colors.text.accent};
  font-size: 40px;
  line-height: 1.3;

  @media (max-width: 600px) {
    font-size: 30px;
  }
`;

const Descricao = styled.p`
  max-width: 680px;
  margin: 0 auto;
  color: ${theme.colors.text.body};
  font-size: 18px;
  line-height: 1.7;

  @media (max-width: 600px) {
    font-size: 16px;
  }
`;

export default function ApresentacaoBusca() {
  return (
    <Secao>
      <Conteudo>
        <Titulo>Encontre profissionais de saúde</Titulo>

        <Descricao>
          Busque profissionais que valorizam um atendimento inclusivo,
          respeitoso e acolhedor.
        </Descricao>
      </Conteudo>
    </Secao>
  );
}
