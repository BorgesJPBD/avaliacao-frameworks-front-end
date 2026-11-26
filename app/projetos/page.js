"use client";

import { useState, useEffect, useMemo } from "react";

const AREAS = ["Frontend", "Backend", "Mobile", "DevOps"];
const CHAVE_STORAGE = "projetos-integradores-ads";

export default function ProjetosPage() {
  // ---------- Formulário controlado ----------
  const [nome, setNome] = useState("");
  const [area, setArea] = useState(AREAS[0]);
  const [prazo, setPrazo] = useState("");

  // ---------- Dados ----------
  const [projetos, setProjetos] = useState([]);
  const [carregado, setCarregado] = useState(false);

  // ---------- Filtros ----------
  const [busca, setBusca] = useState("");
  const [filtroArea, setFiltroArea] = useState("Todas");

  // Validação em tempo real: nome com menos de 5 caracteres
  const nomeInvalido = nome.length > 0 && nome.trim().length < 5;
  const formularioValido = nome.trim().length >= 5 && prazo !== "";

  // Carrega os projetos do localStorage ao montar a página
  useEffect(() => {
    try {
      const salvos = localStorage.getItem(CHAVE_STORAGE);
      if (salvos) setProjetos(JSON.parse(salvos));
    } catch {
      // ignora dados corrompidos
    }
    setCarregado(true);
  }, []);

  // Salva no localStorage sempre que a lista mudar
  // (só depois do carregamento, para não sobrescrever com lista vazia)
  useEffect(() => {
    if (carregado) {
      localStorage.setItem(CHAVE_STORAGE, JSON.stringify(projetos));
    }
  }, [projetos, carregado]);

  // Filtragem otimizada: depende SOMENTE da lista e dos filtros.
  // Digitar no formulário (nome, área, prazo) NÃO reexecuta este cálculo.
  const projetosFiltrados = useMemo(() => {
    const termo = busca.trim().toLowerCase();
    return projetos.filter((p) => {
      const casaTexto = p.nome.toLowerCase().includes(termo);
      const casaArea = filtroArea === "Todas" || p.area === filtroArea;
      return casaTexto && casaArea;
    });
  }, [projetos, busca, filtroArea]);

  function cadastrar(e) {
    e.preventDefault();
    if (!formularioValido) return;

    setProjetos([
      ...projetos,
      { id: Date.now(), nome: nome.trim(), area, prazo },
    ]);
    setNome("");
    setArea(AREAS[0]);
    setPrazo("");
  }

  function remover(id) {
    setProjetos(projetos.filter((p) => p.id !== id));
  }

  const estiloCampo = {
    display: "block",
    width: "100%",
    padding: 8,
    marginTop: 4,
    marginBottom: 12,
    border: "2px solid #94a3b8",
    borderRadius: 4,
  };

  return (
    <main style={{ maxWidth: 720, margin: "0 auto", padding: 24, fontFamily: "sans-serif" }}>
      <h1>Painel de Projetos Integradores – ADS</h1>

      {/* ---------- Formulário de cadastro ---------- */}
      <section aria-labelledby="titulo-cadastro">
        <h2 id="titulo-cadastro">Cadastrar projeto</h2>

        <form onSubmit={cadastrar} noValidate>
          <label htmlFor="nome">Nome do Projeto</label>
          <input
            id="nome"
            type="text"
            value={nome}
            onChange={(e) => setNome(e.target.value)}
            aria-required="true"
            aria-invalid={nomeInvalido ? "true" : "false"}
            aria-describedby={nomeInvalido ? "erro-nome" : undefined}
            style={{
              ...estiloCampo,
              border: nomeInvalido ? "2px solid #dc2626" : estiloCampo.border,
            }}
          />
          {nomeInvalido && (
            <p id="erro-nome" role="alert" style={{ color: "#dc2626", marginTop: -8 }}>
              O nome do projeto deve ter no mínimo 5 caracteres.
            </p>
          )}

          <label htmlFor="area">Área Temática</label>
          <select
            id="area"
            value={area}
            onChange={(e) => setArea(e.target.value)}
            style={estiloCampo}
          >
            {AREAS.map((a) => (
              <option key={a} value={a}>
                {a}
              </option>
            ))}
          </select>

          <label htmlFor="prazo">Prazo de Conclusão</label>
          <input
            id="prazo"
            type="date"
            value={prazo}
            onChange={(e) => setPrazo(e.target.value)}
            aria-required="true"
            style={estiloCampo}
          />

          <button type="submit" disabled={!formularioValido} style={{ padding: "8px 16px" }}>
            Cadastrar
          </button>
        </form>
      </section>

      {/* ---------- Filtros + lista ---------- */}
      <section aria-labelledby="titulo-lista" style={{ marginTop: 32 }}>
        <h2 id="titulo-lista">Projetos cadastrados</h2>

        <label htmlFor="busca">Buscar por nome</label>
        <input
          id="busca"
          type="search"
          value={busca}
          onChange={(e) => setBusca(e.target.value)}
          style={estiloCampo}
        />

        <label htmlFor="filtro-area">Filtrar por área</label>
        <select
          id="filtro-area"
          value={filtroArea}
          onChange={(e) => setFiltroArea(e.target.value)}
          style={estiloCampo}
        >
          <option value="Todas">Todas</option>
          {AREAS.map((a) => (
            <option key={a} value={a}>
              {a}
            </option>
          ))}
        </select>

        <p aria-live="polite">{projetosFiltrados.length} projeto(s) encontrado(s)</p>

        <ul>
          {projetosFiltrados.map((p) => (
            <li key={p.id} style={{ marginBottom: 8 }}>
              <strong>{p.nome}</strong> — {p.area} — prazo:{" "}
              {new Date(p.prazo + "T00:00:00").toLocaleDateString("pt-BR")}{" "}
              <button onClick={() => remover(p.id)} aria-label={`Remover ${p.nome}`}>
                Remover
              </button>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
