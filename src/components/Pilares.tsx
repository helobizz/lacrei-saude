import styled from "styled-components";
import { theme } from "@/styles/theme";
import { UsersRound, HeartHandshake, ShieldCheck } from "lucide-react";

const Secao = styled.section`
  width: 100%;
  padding: 80px 100px;
  background-color: #ffffff;

  @media (max-width: 768px) {
    padding: 56px 24px;
  }
`;

const Conteudo = styled.div`
  max-width: 1200px;
  margin: 0 auto;
`;

const Titulo = styled.h2`
  margin-bottom: 40px;
  color: ${theme.colors.text.accent};
  font-size: 40px;
  text-align: center;

  @media (max-width: 600px) {
    font-size: 28px;
  }
`;

const ListaCards = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 24px;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

const Card = styled.article`
  padding: 32px 24px;
  background-color: #F9F3FF;
  border-radius: 16px;
  text-align: center;
`;

const TituloCard = styled.h3`
  margin-bottom: 16px;
  color: ${theme.colors.text.accent};
  font-size: 24px;
`;

const Descricao = styled.p`
  color: ${theme.colors.text.body};
  font-size: 16px;
  line-height: 1.7;
`;

const Icone = styled.div`
  display: flex;
  justify-content: center;
  margin-bottom: 16px;

  svg {
    width: 40px;
    height: 40px;
    color: ${theme.colors.text.accent};
  }
`;

export default function Pilares() {
  return (
    <Secao>
      <Conteudo>
        <Titulo>Nossos pilares</Titulo>

        <ListaCards>
          <Card>
            <Icone>
              <UsersRound />
            </Icone>
            <TituloCard>Inclusão</TituloCard>
            <Descricao>
              Promover o acesso à saúde respeitando a diversidade e as
              particularidades de cada pessoa.
            </Descricao>
          </Card>

          <Card>
            <Icone>
              <HeartHandshake />
            </Icone>
            <TituloCard>Acolhimento</TituloCard>
            <Descricao>
              Incentivar relações de cuidado pautadas pela escuta, empatia e
              respeito.
            </Descricao>
          </Card>

          <Card>
            <Icone>
              <ShieldCheck />
            </Icone>
            <TituloCard>Segurança</TituloCard>
            <Descricao>
              Valorizar um atendimento em que todas as pessoas possam se sentir
              respeitadas e acolhidas.
            </Descricao>
          </Card>
        </ListaCards>
      </Conteudo>
    </Secao>
  );
}
