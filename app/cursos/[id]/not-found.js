import Link from "next/link";

// Renderizado quando notFound() é chamado em /cursos/[id]
export default function CursoNaoEncontrado() {
  return (
    <div>
      <h1>Curso não encontrado</h1>
      <p>O ID informado não existe no catálogo do TADS.</p>
      <Link href="/cursos/1">Voltar para Sistemas Web</Link>
    </div>
  );
}
