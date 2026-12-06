import { Suspense } from 'react';
import dynamicImport from 'next/dynamic';
import { preconnect } from 'react-dom';

const ConfettiEffect = dynamicImport(() => import('./ConfettiEffect'));

export const dynamic = 'force-dynamic';

export const metadata = {
  title: 'Em Construção - TabNews',
  description: 'Estamos nesse extamo momento reconstruindo o TabNews',
};

async function getTotalContents() {
  try {
    const res = await fetch(
      'https://www.tabnews.com.br/api/v1/contents?strategy=new&per_page=1',
      {
        next: { revalidate: 60 },
        headers: {
          Accept: 'application/json',
        },
        signal: AbortSignal.timeout(5000),
      },
    );

    if (!res.ok) {
      throw new Error(`Falha na requisição da API: status ${res.status}`);
    }

    const total = res.headers.get('x-pagination-total-rows');
    return total ? Number(total) : null;
  } catch (error) {
    console.error('Erro ao buscar total de conteúdos na API pública:', error);
    return null;
  }
}

async function StatsBox() {
  const totalContents = await getTotalContents();

  return (
    <div className="stats-box">
      <span className="stats-label">
        Total de conteúdos publicados no TabNews:
      </span>
      <span className="stats-number" data-total={totalContents ?? ''}>
        {totalContents !== null
          ? totalContents.toLocaleString('pt-BR')
          : 'Indisponível no momento'}
      </span>
    </div>
  );
}

function StatsBoxFallback() {
  return (
    <div className="stats-box" aria-busy="true">
      <span className="stats-label">
        Total de conteúdos publicados no TabNews:
      </span>
      <span className="stats-number stats-skeleton">Carregando...</span>
    </div>
  );
}

export default function Page() {
  preconnect('https://www.tabnews.com.br');

  return (
    <main className="container">
      <ConfettiEffect />
      <div className="badge">🚧 Em Construção</div>
      <h1 className="title">
        Estamos nesse extamo momento reconstruindo o TabNews, um lugar na
        internet para quem trabalha com tecnologia e precisa consumir conteúdos
        com valor contreto
      </h1>
      <Suspense fallback={<StatsBoxFallback />}>
        <StatsBox />
      </Suspense>
      <div className="action-area">
        <a
          href="https://www.tabnews.com.br"
          target="_blank"
          rel="noopener noreferrer"
          className="official-link"
        >
          Acessar site oficial do TabNews &rarr;
        </a>
      </div>
    </main>
  );
}
