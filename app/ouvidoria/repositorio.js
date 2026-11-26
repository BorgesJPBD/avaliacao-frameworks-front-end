// Repositório simulado em memória (vive enquanto o servidor estiver rodando).
// globalThis evita perder os dados quando o Next recarrega o módulo em dev.
const manifestacoes = (globalThis.__manifestacoes ??= []);

export function listarManifestacoes() {
  // mais recentes primeiro
  return [...manifestacoes].reverse();
}

export function salvarManifestacao({ nome, tipo, mensagem }) {
  manifestacoes.push({
    id: Date.now(),
    nome,
    tipo,
    mensagem,
    data: new Date().toLocaleString("pt-BR"),
  });
}
