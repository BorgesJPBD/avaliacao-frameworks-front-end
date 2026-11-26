"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { id: 1, nome: "Sistemas Web" },
  { id: 2, nome: "Banco de Dados" },
  { id: 3, nome: "Engenharia de Software" },
];

export default function BarraLateral() {
  // Estado local: persiste ao trocar de curso, pois o layout não é desmontado
  const [expandido, setExpandido] = useState(true);
  const pathname = usePathname();

  return (
    <aside
      style={{
        width: expandido ? 240 : 70,
        transition: "width 0.2s",
        padding: 16,
        background: "#1e293b",
        borderRadius: 12,
        color: "#fff",
      }}
    >
      <button
        onClick={() => setExpandido(!expandido)}
        style={{ marginBottom: 16, cursor: "pointer", width: "100%" }}
      >
        {expandido ? "« Recolher" : "»"}
      </button>

      <nav>
        <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
          {links.map((curso) => {
            const ativo = pathname === `/cursos/${curso.id}`;
            return (
              <li key={curso.id} style={{ marginBottom: 12 }}>
                <Link
                  href={`/cursos/${curso.id}`}
                  prefetch={true}
                  style={{
                    color: ativo ? "#facc15" : "#fff",
                    fontWeight: ativo ? "bold" : "normal",
                    textDecoration: "none",
                  }}
                >
                  {expandido ? curso.nome : curso.id}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </aside>
  );
}
