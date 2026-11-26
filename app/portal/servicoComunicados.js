// Módulo de serviço protegido: se algum Client Component importar
// este arquivo, o build falha. O código nunca vai para o navegador.
import "server-only";

// Credencial confidencial: existe apenas no servidor
const TOKEN_INTERNO = process.env.COMUNICADOS_TOKEN ?? "token-interno-simulado";

export async function obterComunicados() {
  // Simula uma consulta autenticada a um sistema interno do IFMS
  if (!TOKEN_INTERNO) {
    throw new Error("Token interno não configurado");
  }

  await new Promise((resolve) => setTimeout(resolve, 300));

  return [
    {
      id: 1,
      titulo: "Calendário de provas finais",
      data: "20/11/2026",
      texto: "As provas finais do semestre ocorrerão entre 07/12 e 18/12.",
    },
    {
      id: 2,
      titulo: "Rematrícula 2027/1",
      data: "22/11/2026",
      texto: "O período de rematrícula vai de 05/01 a 16/01 pelo sistema acadêmico.",
    },
    {
      id: 3,
      titulo: "Manutenção do laboratório 3",
      data: "25/11/2026",
      texto: "O laboratório 3 ficará fechado para manutenção nesta sexta-feira.",
    },
  ];
}
