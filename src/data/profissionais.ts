export type Profissional = {
  id: number;
  nome: string;
  especialidade: string;
  localizacao: string;
  modalidade: "Presencial" | "Online";
  descricao: string;
  foto: string;
};

export const profissionais: Profissional[] = [
  {
    id: 1,
    nome: "Marina Costa",
    especialidade: "Psicologia",
    localizacao: "São Paulo - SP",
    modalidade: "Online",
    descricao:
      "Perfil fictício de demonstração. Atendimento ilustrativo na área de Psicologia.",
    foto: "/profissional-1.jpg",
  },
  {
    id: 2,
    nome: "Gabriel Almeida",
    especialidade: "Clínica Geral",
    localizacao: "Curitiba - PR",
    modalidade: "Presencial",
    descricao:
      "Perfil fictício de demonstração. Atendimento ilustrativo na área de Clínica Geral.",
    foto: "/profissional-2.jpg",
  },
  {
    id: 3,
    nome: "Luiza Ferreira",
    especialidade: "Nutrição",
    localizacao: "São Paulo - SP",
    modalidade: "Presencial",
    descricao:
      "Perfil fictício de demonstração. Atendimento ilustrativo na área de Nutrição.",
    foto: "/profissional-3.jpg",
  },
];
