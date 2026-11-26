import "./globals.css";
import Providers from "./providers";
import Cabecalho from "./Cabecalho";

export const metadata = {
  title: "Prova Framework Front",
  description: "Prova de Next.js 16 – App Router",
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body>
        {/* Provedor de acessibilidade envolvendo toda a aplicação */}
        <Providers>
          <Cabecalho />
          {children}
        </Providers>
      </body>
    </html>
  );
}
