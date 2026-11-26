import BarraLateral from "./BarraLateral";

// Layout aninhado de /cursos (Server Component)
// Ele é compartilhado por todas as rotas /cursos/[id] e não é re-renderizado
// na navegação entre cursos, por isso o estado da BarraLateral se mantém.
export default function CursosLayout({ children }) {
  return (
    <div style={{ display: "flex", gap: 24, padding: 24, maxWidth: 1000, margin: "0 auto" }}>
      <BarraLateral />
      <main style={{ flex: 1, padding: 32, margin: 0 }}>{children}</main>
    </div>
  );
}
