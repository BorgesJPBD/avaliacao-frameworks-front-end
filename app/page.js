import Link from "next/link";

const questoes = [
  { rota: "/cursos/1", titulo: "Questão 1 – Catálogo Acadêmico", descricao: "Layouts aninhados, segmento dinâmico [id] e Link com prefetch" },
  { rota: "/projetos", titulo: "Questão 2 – Gestão de Projetos", descricao: "Formulário acessível, useMemo e localStorage" },
  { rota: "/dashboard", titulo: "Questão 3 – Dashboard Analítico", descricao: "Streaming, Suspense, skeleton e loading.js" },
  { rota: "/ouvidoria", titulo: "Questão 4 – Ouvidoria Acadêmica", descricao: "Server Action, FormData e revalidatePath" },
  { rota: "/portal", titulo: "Questão 5 – Portal IFMS", descricao: "Context API de acessibilidade e server-only" },
];

export default function Home() {
  return (
    <main style={{ maxWidth: 720, margin: "0 auto", padding: 24, fontFamily: "sans-serif" }}>
      <h1>Avaliação – Frameworks Front-end</h1>
      <p>Next.js 16 · App Router · JavaScript</p>

      <nav aria-label="Questões práticas">
        <ul style={{ listStyle: "none", padding: 0 }}>
          {questoes.map((q) => (
            <li key={q.rota} style={{ marginBottom: 16 }}>
              <Link
                href={q.rota}
                style={{
                  display: "block",
                  padding: 16,
                  border: "1px solid #cbd5e1",
                  borderRadius: 8,
                  textDecoration: "none",
                  color: "inherit",
                }}
              >
                <strong>{q.titulo}</strong>
                <br />
                <small>{q.descricao}</small>
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </main>
  );
}
