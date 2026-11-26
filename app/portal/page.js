// Server Component: busca dados confidenciais no servidor
import { obterComunicados } from "./servicoComunicados";
import BarraAcessibilidade from "./BarraAcessibilidade";

export default async function PortalPage() {
  const comunicados = await obterComunicados();

  return (
    <main style={{ maxWidth: 760, margin: "0 auto", padding: 24, fontFamily: "sans-serif" }}>
      {/* Client Component que consome o contexto */}
      <BarraAcessibilidade />

      <h1>Portal de Comunicados do IFMS</h1>

      {/* Mural gerado no servidor */}
      <section aria-labelledby="titulo-mural">
        <h2 id="titulo-mural">Mural de avisos</h2>
        <ul style={{ listStyle: "none", padding: 0 }}>
          {comunicados.map((c) => (
            <li
              key={c.id}
              style={{ border: "1px solid currentColor", borderRadius: 8, padding: 16, marginBottom: 16 }}
            >
              <h3 style={{ margin: 0 }}>{c.titulo}</h3>
              <small>{c.data}</small>
              <p style={{ marginBottom: 0 }}>{c.texto}</p>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
