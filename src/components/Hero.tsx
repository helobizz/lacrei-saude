import Image from "next/image";
import Link from "next/link";
import styled from "styled-components";
import { theme } from "@/styles/theme";

const Secao = styled.section`
  position: relative;
  min-height: 500px;
  display: flex;
  align-items: center;
  overflow: hidden;
  background-color: ${theme.colors.background.default};

  @media (max-width: 600px) {
    min-height: 600px;
    align-items: flex-start;
  }
`;

const ImagemFundo = styled(Image)`
  object-fit: cover;
  object-position: center;

  @media (max-width: 600px) {
    object-position: 65% center;
    opacity: 0.35;
  }
`;

const Degrade = styled.div`
  position: absolute;
  inset: 0;
  background: linear-gradient(
    90deg,
    #ffffff 0%,
    rgba(255, 255, 255, 0.96) 35%,
    rgba(255, 255, 255, 0.15) 75%,
    transparent 100%
  );

  @media (max-width: 600px) {
    background: linear-gradient(
      180deg,
      rgba(255, 255, 255, 0.35) 0%,
      rgba(255, 255, 255, 0.65) 45%,
      rgba(255, 255, 255, 0.85) 100%
    );
  }
`;

const Conteudo = styled.div`
  position: relative;
  z-index: 1;
  width: 100%;
  margin: 0;
  padding: 60px 150px;

  @media (max-width: 600px) {
    padding: 48px 24px;
  }
`;

const Texto = styled.div`
  max-width: 520px;
`;

const Titulo = styled.h1`
  color: ${theme.colors.text.accent};
  font-size: 48px;
  line-height: 1.2;
  margin-bottom: 20px;

  @media (max-width: 600px) {
    font-size: 34px;
  }
`;

const Descricao = styled.p`
  color: ${theme.colors.text.body};
  font-size: 18px;
  line-height: 1.6;
  margin-bottom: 28px;
`;

const Botao = styled(Link)`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 14px 24px;

  background-color: ${theme.colors.background.accent};
  color: ${theme.colors.text.invert};

  border-radius: 6px;
  font-size: 16px;
  font-weight: 700;
  text-decoration: none;

  transition: background-color 0.2s;

  &:hover {
    background-color: ${theme.colors.background.accentHover};
  }

  &:focus-visible {
    outline: 3px solid ${theme.colors.border.focus};
    outline-offset: 3px;
  }
`;

export default function Hero() {
  return (
    <Secao>
      <ImagemFundo src="/hero-lacrei.png" alt="" fill priority sizes="100vw" preload />

      <Degrade />

      <Conteudo>
        <Texto>
          <Titulo>Saúde com acolhimento, respeito e inclusão.</Titulo>

          <Descricao>
            A Lacrei Saúde conecta pessoas <b>LGBTQIAPN+</b> a profissionais de
            saúde, promovendo uma experiência de cuidado mais inclusiva e
            acolhedora.
          </Descricao>

          <Botao href="/buscar">Encontrar profissionais</Botao>
        </Texto>
      </Conteudo>
    </Secao>
  );
}
