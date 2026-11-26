"use client";

import { useActionState } from "react";

const estadoInicial = { sucesso: false, erros: {} };

export default function FormularioOuvidoria({ acao, tipos }) {
  // useActionState envia o FormData para a Server Action sem recarregar a página
  const [estado, formAction, pendente] = useActionState(acao, estadoInicial);
  const erros = estado.erros ?? {};

  const campo = { display: "block", width: "100%", padding: 8, marginTop: 4, marginBottom: 4 };

  return (
    <form action={formAction} noValidate>
      <label htmlFor="nome">Nome</label>
      <input
        id="nome"
        name="nome"
        type="text"
        aria-invalid={erros.nome ? "true" : "false"}
        aria-describedby={erros.nome ? "erro-nome" : undefined}
        style={campo}
      />
      {erros.nome && <p id="erro-nome" style={{ color: "#dc2626" }}>{erros.nome}</p>}

      <label htmlFor="tipo">Tipo de Manifestação</label>
      <select
        id="tipo"
        name="tipo"
        defaultValue={tipos[0]}
        aria-invalid={erros.tipo ? "true" : "false"}
        aria-describedby={erros.tipo ? "erro-tipo" : undefined}
        style={campo}
      >
        {tipos.map((t) => (
          <option key={t} value={t}>
            {t}
          </option>
        ))}
      </select>
      {erros.tipo && <p id="erro-tipo" style={{ color: "#dc2626" }}>{erros.tipo}</p>}

      <label htmlFor="mensagem">Mensagem</label>
      <textarea
        id="mensagem"
        name="mensagem"
        rows={4}
        aria-invalid={erros.mensagem ? "true" : "false"}
        aria-describedby={erros.mensagem ? "erro-mensagem" : undefined}
        style={campo}
      />
      {erros.mensagem && (
        <p id="erro-mensagem" style={{ color: "#dc2626" }}>{erros.mensagem}</p>
      )}

      <button type="submit" disabled={pendente} style={{ marginTop: 12, padding: "8px 16px" }}>
        {pendente ? "Registrando manifestação..." : "Enviar manifestação"}
      </button>

      <p role="status" aria-live="polite" style={{ color: "#16a34a" }}>
        {estado.sucesso && !pendente ? "Manifestação registrada com sucesso!" : ""}
      </p>
    </form>
  );
}
