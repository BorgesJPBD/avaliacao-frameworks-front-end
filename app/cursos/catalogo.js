// Catálogo interno de cursos (dados simulados)
export const cursos = {
  1: {
    titulo: "Sistemas Web",
    cargaHoraria: "80 horas",
    ementa:
      "Fundamentos do desenvolvimento web: HTML, CSS, JavaScript, React e Next.js com App Router, renderização no servidor e consumo de APIs.",
    preRequisitos: ["Lógica de Programação", "Introdução à Web"],
  },
  2: {
    titulo: "Banco de Dados",
    cargaHoraria: "60 horas",
    ementa:
      "Modelagem conceitual e lógica, modelo relacional, normalização, linguagem SQL (DDL e DML), consultas, índices e transações.",
    preRequisitos: ["Lógica de Programação"],
  },
  3: {
    titulo: "Engenharia de Software",
    cargaHoraria: "60 horas",
    ementa:
      "Processos de software, metodologias ágeis, levantamento de requisitos, modelagem UML, testes e qualidade de software.",
    preRequisitos: ["Programação Orientada a Objetos", "Banco de Dados"],
  },
};
