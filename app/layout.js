import './globals.css';

export const metadata = {
  title: 'Curso.dev - IA Generativa',
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
