// Feedback imediato ao requisitar a rota /dashboard
export default function Loading() {
  const barra = { height: 16, background: "#e2e8f0", borderRadius: 4, marginBottom: 12 };
  const cartao = { border: "1px solid #cbd5e1", borderRadius: 8, padding: 20, marginBottom: 24 };

  return (
    <main
      style={{ maxWidth: 720, margin: "0 auto", padding: 24, fontFamily: "sans-serif" }}
      aria-busy="true"
    >
      <p role="status">Carregando dashboard...</p>
      <div style={cartao}>
        <div style={{ ...barra, width: "50%", height: 24 }} />
        <div style={{ ...barra, width: "40%" }} />
        <div style={{ ...barra, width: "35%" }} />
        <div style={{ ...barra, width: "45%" }} />
      </div>
      <div style={cartao}>
        <div style={{ ...barra, width: "60%", height: 24 }} />
        <div style={{ ...barra, width: "90%" }} />
        <div style={{ ...barra, width: "80%" }} />
      </div>
    </main>
  );
}
