# Lacrei Saúde — Desafio Técnico

Projeto desenvolvido como parte do desafio técnico da **Lacrei Saúde**, com o objetivo de criar uma experiência digital acessível, responsiva e acolhedora para pessoas LGBTQIAPN+ que buscam atendimento em saúde.

## Sobre o projeto

A aplicação apresenta duas páginas principais:

- **Página inicial (`/`)**: apresenta a proposta da Lacrei Saúde, seus valores e pilares de atuação.
- **Busca de profissionais (`/buscar`)**: permite pesquisar profissionais fictícios e filtrar os resultados por especialidade, localização e modalidade de atendimento.

A aplicação utiliza dados demonstrativos. Os profissionais apresentados não representam pessoas reais e as opções de contato não realizam comunicação externa.

## Tecnologias utilizadas

- Next.js 16
- React
- TypeScript
- Styled Components
- Lucide React
- Vitest
- React Testing Library

## Requisitos

Para executar o projeto localmente, é necessário ter instalado:

- Node.js
- npm

## Como executar

1. Clone o repositório:

```bash
git clone https://github.com/helobizz/lacrei-saude.git
```

2. Entre na pasta:

```bash
cd lacrei-saude
```

3. Instale as dependências:

```bash
npm install
```

4. Inicie o servidor de desenvolvimento:

```bash
npm run dev
```

5. Acesse `http://localhost:3000` no navegador.

## Testes automatizados

Os testes foram desenvolvidos com Vitest e React Testing Library.

Para executar:

```bash
npm run test
```

Atualmente, existem testes para os componentes:

- ApresentacaoBusca
- Pilares
- ChamadaFinal

## Build de produção

Para verificar e gerar a versão de produção:

```bash
npm run build
```

Para executar a versão gerada:

```bash
npm run start
```

## Acessibilidade e responsividade

O projeto utiliza elementos semânticos, navegação por teclado, atributos ARIA quando necessários e layouts adaptados para dispositivos móveis.

O desenvolvimento considera os princípios de acessibilidade e identidade visual do Marsha Design System.

## Decisões técnicas

- **Next.js com App Router:** organização das páginas e gerenciamento de rotas.
- **TypeScript:** tipagem estática para auxiliar na manutenção e confiabilidade do código.
- **Styled Components:** criação de componentes estilizados e organização dos estilos.
- **Componentização:** divisão das interfaces em componentes reutilizáveis.
- **Dados demonstrativos:** utilização de perfis fictícios para representar a experiência de busca sem expor dados pessoais.
- **Vitest e React Testing Library:** validação automatizada da renderização de componentes e de elementos importantes da interface.

## Deploy

O projeto está publicado na Vercel:

https://lacrei-saude-gilt-five.vercel.app/

## Rollback

Caso uma nova versão apresente problemas, é possível acessar a seção
Deployments da Vercel, selecionar uma versão anterior estável e
promovê-la novamente para produção.

## Uso de IA e Refatoração

Ferramentas de inteligência artificial foram utilizadas como apoio durante o desenvolvimento, principalmente para esclarecer conceitos, auxiliar na identificação de problemas e sugerir melhorias.

As sugestões foram analisadas e adaptadas conforme as necessidades do projeto. A implementação, os testes e as decisões finais foram acompanhados e validados durante o desenvolvimento.

## Autoria

Desenvolvido por Heloísa Vale.

**Repositório:** https://github.com/helobizz/lacrei-saude