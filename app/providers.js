"use client";

import { createContext, useContext, useState } from "react";

export const AcessibilidadeContext = createContext(null);

// Provedor global: recebe Server Components como children
// sem transformá-los em Client Components
export default function Providers({ children }) {
  const [altoContraste, setAltoContraste] = useState(false); // ativo / inativo
  const [tamanhoFonte, setTamanhoFonte] = useState("normal"); // "normal" | "ampliada"

  const valor = {
    altoContraste,
    tamanhoFonte,
    alternarContraste: () => setAltoContraste((atual) => !atual),
    alternarFonte: () =>
      setTamanhoFonte((atual) => (atual === "normal" ? "ampliada" : "normal")),
  };

  return (
    <AcessibilidadeContext.Provider value={valor}>
      <div
        className={altoContraste ? "alto-contraste" : ""}
        style={{
          minHeight: "100vh",
          background: altoContraste ? "#000" : "#f1f5f9",
          color: altoContraste ? "#ffeb3b" : "#0f172a",
          fontSize: tamanhoFonte === "ampliada" ? "1.3rem" : "1rem",
        }}
      >
        {children}
      </div>
    </AcessibilidadeContext.Provider>
  );
}

// Hook de acesso ao contexto
export function useAcessibilidade() {
  const contexto = useContext(AcessibilidadeContext);
  if (!contexto) {
    throw new Error("useAcessibilidade deve ser usado dentro de <Providers>");
  }
  return contexto;
}
