import Link from "next/link";
import styled from "styled-components";
import Image from "next/image";
import { theme } from "@/styles/theme";

const Cabecalho = styled.header`
  width: 100%;
  background-color: ${theme.colors.background.default};
`;

const Conteudo = styled.div`
  width: 100%;
  margin: 0;
  padding: 30px 150px;

  display: flex;
  align-items: center;
  justify-content: space-between;

  @media (max-width: 600px) {
    padding: 16px 20px;
  }
`;

const LogoDesktop = styled.div`
  display: flex;
  align-items: center;
  gap: 4px;

  img:first-child {
    width: 36px;
    height: auto;
  }

  img:last-child {
    width: 160px;
    height: auto;
  }

  @media (max-width: 600px) {
    display: none;
  }
`;

const LogoMobile = styled.div`
  display: none;

  @media (max-width: 600px) {
    display: block;

    img {
      width: 150px;
      height: auto;
    }
  }
`;

const BotaoAjuda = styled(Link)`
  display: flex;
  align-items: center;
  justify-content: center;

  min-width: 80px;
  min-height: 36px;
  padding: 8px 20px;

  border: 1px solid ${theme.colors.border.accent};
  border-radius: 6px;
  box-shadow: 0 3px 8px rgba(0, 0, 0, 0.18);

  color: ${theme.colors.text.accent};
  background-color: ${theme.colors.background.default};

  font-size: 14px;
  font-weight: 700;
  text-decoration: none;

  &:hover {
    background-color: ${theme.colors.background.success};
  }

  &:focus-visible {
    outline: 3px solid ${theme.colors.border.focus};
    outline-offset: 3px;
  }

  @media (max-width: 600px) {
    min-width: 22px;
    min-height: 22px;
    width: 22px;
    height: 22px;
    padding: 0;
    border-radius: 50%;
    font-size: 18px;
    font-weight: 800;
    border: 2.5px solid ${theme.colors.border.accent};
    box-shadow: 0 0px 0px rgba(0, 0, 0, 0.18);
  }
`;

const TextoAjuda = styled.span`
  display: inline;

  @media (max-width: 600px) {
    display: none;
  }
`;

const IconeAjuda = styled.span`
  display: none;

  @media (max-width: 600px) {
    display: inline;
  }
`;

export default function Header() {
  return (
    <Cabecalho>
      <Conteudo>
        <Link href="/" aria-label="Voltar para a página inicial">
          <LogoDesktop>
            <Image
              src="/logo-ls.svg"
              alt="LS"
              width={36}
              height={36}
              style={{ width: "36px", height: "auto" }}
            />

            <Image
              src="/logo-lacrei-saude.svg"
              alt="Lacrei Saúde"
              width={160}
              height={36}
              style={{ width: "160px", height: "auto" }}
            />
          </LogoDesktop>

          <LogoMobile>
            <Image
              src="/logo-lacrei-saude.svg"
              alt="Lacrei Saúde"
              width={150}
              height={36}
              style={{ width: "150px", height: "auto" }}
            />
          </LogoMobile>
        </Link>

        <BotaoAjuda href="#ajuda" aria-label="Ajuda">
          <TextoAjuda>Ajuda</TextoAjuda>
          <IconeAjuda aria-hidden="true">?</IconeAjuda>
        </BotaoAjuda>
      </Conteudo>
    </Cabecalho>
  );
}
