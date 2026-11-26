"use client";

import { useAcessibilidade } from "../providers";

export default function BarraAcessibilidade() {
  const { altoContraste, tamanhoFonte, alternarContraste, alternarFonte } =
    useAcessibilidade();

  const botao = { padding: "8px 14px", marginRight: 8, cursor: "pointer", fontSize: "inherit" };

  return (
    <div
      role="toolbar"
      aria-label="Ferramentas de acessibilidade"
      style={{ padding: 12, borderBottom: "2px solid currentColor", marginBottom: 24 }}
    >
      <button onClick={alternarContraste} aria-pressed={altoContraste} style={botao}>
        Alto contraste: {altoContraste ? "Ativo" : "Inativo"}
      </button>

      <button
        onClick={alternarFonte}
        aria-pressed={tamanhoFonte === "ampliada"}
        style={botao}
      >
        Fonte: {tamanhoFonte === "ampliada" ? "Ampliada" : "Normal"}
      </button>
    </div>
  );
}
