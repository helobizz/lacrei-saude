export type Profissional = {
  id: number;
  nome: string;
  especialidade: string;
  localizacao: string;
  modalidade: "Presencial" | "Online";
};

export const profissionais: Profissional[] = [
  {
    id: 1,
    nome: "Profissional de demonstração 1",
    especialidade: "Psicologia",
    localizacao: "São Paulo - SP",
    modalidade: "Online",
  },
  {
    id: 2,
    nome: "Profissional de demonstração 2",
    especialidade: "Clínica Geral",
    localizacao: "Curitiba - PR",
    modalidade: "Presencial",
  },
  {
    id: 3,
    nome: "Profissional de demonstração 3",
    especialidade: "Nutrição",
    localizacao: "São Paulo - SP",
    modalidade: "Presencial",
  },
];
