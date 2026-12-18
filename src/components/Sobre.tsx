
import Image from "next/image";
import styled from "styled-components";
import { theme } from "@/styles/theme";

const Secao = styled.section`
  width: 100%;
  padding: 80px 100px;
  background-color: #f7fcfa;

  @media (max-width: 768px) {
    padding: 56px 24px;
  }
`;

const Conteudo = styled.div`
  max-width: 1200px;
  margin: 0 auto;

  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 64px;

  @media (max-width: 768px) {
    flex-direction: column;
    gap: 40px;
  }
`;

const Texto = styled.div`
  flex: 1;
  max-width: 520px;
`;

const Titulo = styled.h2`
  color: ${theme.colors.text.accent};
  font-size: 36px;
  line-height: 1.3;
  margin-bottom: 24px;

  @media (max-width: 600px) {
    font-size: 28px;
  }
`;

const Descricao = styled.p`
  color: ${theme.colors.text.body};
  font-size: 18px;
  line-height: 1.7;

  & + & {
    margin-top: 16px;
  }

  @media (max-width: 600px) {
    font-size: 16px;
  }
`;

const Imagens = styled.div`
  position: relative;
  flex: 1;
  min-height: 420px;
  max-width: 520px;
  width: 100%;

  @media (max-width: 768px) {
    min-height: 360px;
    max-width: 100%;
  }
`;

const ImagemPrincipal = styled(Image)`
  width: 85%;
  height: 360px;
  object-fit: cover;
  border-radius: 24px;

  @media (max-width: 768px) {
    width: 100%;
    height: 300px;
  }
`;

const ImagemSecundaria = styled(Image)`
  position: absolute;
  right: 0;
  bottom: 0;
  width: 48%;
  height: 190px;
  object-fit: cover;
  border: 6px solid #F7FCFA;
  border-radius: 20px;

  @media (max-width: 768px) {
    width: 48%;
    height: 155px;
  }
`;

export default function Sobre() {
  return (
    <Secao id="sobre">
      <Conteudo>
        <Texto>
          <Titulo>Cuidado em saúde deve ser para todas as pessoas.</Titulo>

          <Descricao>
            A Lacrei Saúde é uma plataforma que conecta pessoas LGBTQIAPN+ a
            profissionais de saúde, promovendo o acesso a um atendimento mais
            inclusivo, respeitoso e acolhedor.
          </Descricao>

          <Descricao>
            Acreditamos que todas as pessoas merecem ser cuidadas com dignidade,
            segurança e respeito à sua identidade.
          </Descricao>
        </Texto>

        <Imagens>
          <ImagemPrincipal
            src="/sobre-consulta.png"
            alt="Profissional de saúde conversando com uma pessoa durante uma consulta acolhedora."
            width={450}
            height={300}
            sizes="(max-width: 768px) 100vw, 450px"
          />

          <ImagemSecundaria
            src="/sobre-comunidade.png"
            alt="Grupo diverso de pessoas reunidas em um ambiente acolhedor."
            width={214}
            height={143}
            sizes="(max-width: 768px) 48vw, 214px"
          />
        </Imagens>
      </Conteudo>
    </Secao>
  );
}
