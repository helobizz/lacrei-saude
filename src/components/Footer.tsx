"use client";

import Image from "next/image";
import styled from "styled-components";
import { theme } from "@/styles/theme";

interface FooterProps {
  showScrollToTop?: boolean;
}

const Rodape = styled.footer`
  width: 100%;
  background-color: ${theme.colors.background.default};
  color: ${theme.colors.text.body};
`;

const Conteudo = styled.div`
  position: relative;
  max-width: 1200px;
  width: 100%;
  margin: 0 auto;
  padding: 48px 24px;

  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 40px;

  &::before {
    content: "";
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    border-top: 1px solid ${theme.colors.border.divider};
  }

  @media (max-width: 768px) {
    padding: 40px 24px;
    flex-direction: column;
    gap: 32px;

    &::before {
      left: 24px;
      right: 24px;
    }
  }
`;

const Logo = styled.div`
  display: flex;
  align-items: center;
  gap: 4px;
  flex-shrink: 0;

  img:first-child {
    width: 36px;
    height: 36px;
  }

  img:last-child {
    width: 150px;
    height: auto;
  }

  @media (max-width: 768px) {
    display: none;
  }
`;

const Informacoes = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 40px;

  @media (max-width: 768px) {
    width: 100%;
    gap: 32px;
  }
`;

const Navegacao = styled.nav`
  ul {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 16px 32px;
    list-style: none;
  }

  a {
    color: ${theme.colors.text.body};
    font-size: 15px;
    text-decoration: none;
    transition: color 0.2s;

    &:hover {
      color: ${theme.colors.text.accent};
    }

    &:focus-visible {
      outline: 3px solid ${theme.colors.border.focus};
      outline-offset: 4px;
    }
  }

  @media (max-width: 768px) {
    ul {
      flex-direction: column;
      align-items: flex-start;
      gap: 24px;
    }
  }
`;

const RedesSociais = styled.div`
  display: flex;
  align-items: center;
  gap: 28px;

  a {
    display: flex;
    color: ${theme.colors.text.accent};
    transition: opacity 0.2s;

    &:hover {
      opacity: 0.7;
    }

    &:focus-visible {
      outline: 3px solid ${theme.colors.border.focus};
      outline-offset: 4px;
    }
  }

  svg {
    width: 20px;
    height: 20px;
  }
`;

const BotaoTopo = styled.button`
  width: 48px;
  height: 48px;
  flex-shrink: 0;

  display: flex;
  align-items: center;
  justify-content: center;

  border: 2px solid ${theme.colors.border.accent};
  border-radius: 8px;

  color: ${theme.colors.text.accent};
  background-color: ${theme.colors.background.default};

  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.12);
  transition: background-color 0.2s;

  &:hover {
    background-color: ${theme.colors.background.success};
  }

  &:focus-visible {
    outline: 3px solid ${theme.colors.border.focus};
    outline-offset: 3px;
  }

  @media (max-width: 768px) {
    align-self: flex-end;
  }
`;

export default function Footer({ showScrollToTop = true }: FooterProps) {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <Rodape>
      <Conteudo>
        <Logo>
          <Image
            src="/logo-ls-footer.svg"
            alt="Lacrei Saúde"
            width={200}
            height={60}
          />
        </Logo>

        <Informacoes>
          <Navegacao aria-label="Links do rodapé">
            <ul>
              <li>
                <a href="#lacrei-saude">Lacrei Saúde</a>
              </li>

              <li>
                <a href="#pessoas-profissionais">Pessoas Profissionais</a>
              </li>

              <li>
                <a href="#politica-de-privacidade">Política de Privacidade</a>
              </li>

              <li>
                <a href="#termos-de-uso">Termos de Uso</a>
              </li>
            </ul>
          </Navegacao>

          <RedesSociais>
            <a
              href="https://www.facebook.com/share/1CZTGWkR9X/?mibextid=wwXIfr"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook da Lacrei Saúde"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
              </svg>
            </a>

            <a
              href="https://www.instagram.com/lacreisaude/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram da Lacrei Saúde"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <rect width="20" height="20" x="2" y="2" rx="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
              </svg>
            </a>

            <a
              href="https://br.linkedin.com/company/lacreisaude"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn da Lacrei Saúde"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <rect width="18" height="18" x="3" y="3" rx="2" />
                <line x1="8" x2="8" y1="11" y2="16" />
                <line x1="8" x2="8" y1="8" y2="8.01" />
                <path d="M12 16v-5a2 2 0 0 1 4 0v5" />
              </svg>
            </a>

            <a
              href="mailto:contato@lacreisaude.com.br"
              aria-label="Enviar e-mail para a Lacrei Saúde"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <rect width="20" height="16" x="2" y="4" rx="2" />
                <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
              </svg>
            </a>
          </RedesSociais>
        </Informacoes>

        {showScrollToTop && (
          <BotaoTopo
            type="button"
            onClick={scrollToTop}
            aria-label="Voltar ao topo"
            title="Voltar ao topo"
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="m18 15-6-6-6 6" />
            </svg>
          </BotaoTopo>
        )}
      </Conteudo>
    </Rodape>
  );
}
