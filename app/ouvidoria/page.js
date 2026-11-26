import { revalidatePath } from "next/cache";
import { listarManifestacoes, salvarManifestacao } from "./repositorio";
import FormularioOuvidoria from "./FormularioOuvidoria";

const TIPOS = ["Elogio", "Sugestão", "Reclamação"];

// ---------- Server Action (executa somente no servidor) ----------
async function registrarManifestacao(estadoAnterior, formData) {
  "use server";

  const nome = String(formData.get("nome") ?? "").trim();
  const tipo = String(formData.get("tipo") ?? "");
  const mensagem = String(formData.get("mensagem") ?? "").trim();

  // Simula latência de rede/banco para exibir o feedback no botão
  await new Promise((resolve) => setTimeout(resolve, 1000));

  // Validação no servidor -> objeto estruturado de erro
  const erros = {};
  if (!nome) erros.nome = "Informe seu nome.";
  if (!TIPOS.includes(tipo)) erros.tipo = "Selecione um tipo de manifestação válido.";
  if (mensagem.length < 10) erros.mensagem = "A mensagem deve ter no mínimo 10 caracteres.";

  if (Object.keys(erros).length > 0) {
    return { sucesso: false, erros };
  }

  // Dados válidos: persiste e revalida o mural imediatamente
  salvarManifestacao({ nome, tipo, mensagem });
  revalidatePath("/ouvidoria");

  return { sucesso: true, erros: {} };
}

// ---------- Página (Server Component) ----------
export default function OuvidoriaPage() {
  const manifestacoes = listarManifestacoes();

  return (
    <main style={{ maxWidth: 720, margin: "0 auto", padding: 24, fontFamily: "sans-serif" }}>
      <h1>Ouvidoria Acadêmica</h1>

      <FormularioOuvidoria acao={registrarManifestacao} tipos={TIPOS} />

      <section aria-labelledby="titulo-mural" style={{ marginTop: 32 }}>
        <h2 id="titulo-mural">Mural público</h2>

        {manifestacoes.length === 0 ? (
          <p>Nenhuma manifestação registrada ainda.</p>
        ) : (
          <ul style={{ listStyle: "none", padding: 0 }}>
            {manifestacoes.map((m) => (
              <li
                key={m.id}
                style={{ border: "1px solid #cbd5e1", borderRadius: 8, padding: 12, marginBottom: 12 }}
              >
                <strong>{m.tipo}</strong> — {m.nome} <small>({m.data})</small>
                <p style={{ margin: "8px 0 0" }}>{m.mensagem}</p>
              </li>
            ))}
          </ul>
        )}
      </section>
    </main>
  );
}
