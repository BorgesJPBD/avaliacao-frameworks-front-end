import { notFound } from "next/navigation";
import { cursos } from "../catalogo";

// Server Component assíncrono
export default async function CursoPage({ params }) {
  // No Next.js 16, params é uma Promise e precisa ser aguardada
  const { id } = await params;

  const curso = cursos[id];

  // ID inexistente no catálogo -> dispara a página 404
  if (!curso) {
    notFound();
  }

  return (
    <article>
      <h1>{curso.titulo}</h1>
      <p>
        <strong>Carga horária:</strong> {curso.cargaHoraria}
      </p>

      <h2>Ementa</h2>
      <p>{curso.ementa}</p>

      <h2>Pré-requisitos</h2>
      <ul>
        {curso.preRequisitos.map((req) => (
          <li key={req}>{req}</li>
        ))}
      </ul>
    </article>
  );
}
