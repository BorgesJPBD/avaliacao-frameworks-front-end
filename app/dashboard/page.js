import { Suspense } from "react";

// Garante renderização a cada requisição (sem pré-renderização estática)
export const dynamic = "force-dynamic";

// ---------- Simulação de fontes de dados ----------
function esperar(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

// Bloco A: resposta rápida (500ms)
async function buscarMetricasRapidas() {
  await esperar(500);
  return { alunosAtivos: 1248, turmas: 37, aprovacaoGeral: "82%" };
}

// Bloco B: consulta demorada (3 segundos)
async function buscarRelatorioEvasao() {
  await esperar(3000);
  return [
    { semestre: "2024/1", taxa: "14%" },
    { semestre: "2024/2", taxa: "11%" },
    { semestre: "2025/1", taxa: "9%" },
    { semestre: "2025/2", taxa: "7%" },
  ];
}

// ---------- Componentes ----------
const cartao = {
  border: "1px solid #cbd5e1",
  borderRadius: 8,
  padding: 20,
  marginBottom: 24,
};

function BlocoMetricas({ metricas }) {
  return (
    <section style={cartao}>
      <h2>Bloco A – Métricas Rápidas</h2>
      <p>Alunos ativos: <strong>{metricas.alunosAtivos}</strong></p>
      <p>Turmas: <strong>{metricas.turmas}</strong></p>
      <p>Aprovação geral: <strong>{metricas.aprovacaoGeral}</strong></p>
    </section>
  );
}

// Server Component assíncrono que espera a consulta lenta
async function BlocoEvasao({ dadosPromise }) {
  const dados = await dadosPromise;
  return (
    <section style={cartao}>
      <h2>Bloco B – Relatório Histórico de Evasão</h2>
      <table cellPadding={8}>
        <thead>
          <tr>
            <th>Semestre</th>
            <th>Taxa de evasão</th>
          </tr>
        </thead>
        <tbody>
          {dados.map((d) => (
            <tr key={d.semestre}>
              <td>{d.semestre}</td>
              <td>{d.taxa}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}

// Skeleton exibido enquanto o Bloco B carrega
function SkeletonEvasao() {
  const barra = { height: 16, background: "#e2e8f0", borderRadius: 4, marginBottom: 12 };
  return (
    <section style={cartao} aria-busy="true" aria-label="Carregando relatório de evasão">
      <div style={{ ...barra, width: "60%", height: 24 }} />
      <div style={{ ...barra, width: "90%" }} />
      <div style={{ ...barra, width: "80%" }} />
      <div style={{ ...barra, width: "85%" }} />
      <div style={{ ...barra, width: "70%" }} />
    </section>
  );
}

// ---------- Página (Server Component assíncrono) ----------
export default async function DashboardPage() {
  // Dispara a consulta lenta primeiro (em paralelo), sem aguardar
  const evasaoPromise = buscarRelatorioEvasao();

  // Aguarda apenas os dados rápidos
  const metricas = await buscarMetricasRapidas();

  return (
    <main style={{ maxWidth: 720, margin: "0 auto", padding: 24, fontFamily: "sans-serif" }}>
      <h1>Dashboard Analítico Acadêmico</h1>

      <BlocoMetricas metricas={metricas} />

      {/* Bloco B isolado: chega depois via streaming */}
      <Suspense fallback={<SkeletonEvasao />}>
        <BlocoEvasao dadosPromise={evasaoPromise} />
      </Suspense>
    </main>
  );
}
