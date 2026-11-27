"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

// Cabeçalho exibido em todas as páginas, com botão de voltar ao início
export default function Cabecalho() {
  const pathname = usePathname();
  const naInicial = pathname === "/";

  return (
    <header className="cabecalho">
      <Link href="/" className="cabecalho-titulo">
          Avaliação · Frameworks Front-end
      </Link>

      {!naInicial && (
        <Link href="/" className="botao-voltar">
          ← Voltar ao início
        </Link>
      )}
    </header>
  );
}
