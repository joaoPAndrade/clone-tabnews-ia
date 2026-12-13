import { spawn } from 'node:child_process';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';

const PORT = process.env.PORT || 3000;
const BASE_URL = process.env.BASE_URL?.startsWith('http')
  ? process.env.BASE_URL
  : `http://localhost:${PORT}`;

let serverProcess;

async function waitForServer(url, timeoutMs = 15000) {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    try {
      const response = await fetch(url);
      if (response.status > 0) return;
    } catch {
      // Server not ready yet
    }
    await new Promise((resolve) => setTimeout(resolve, 250));
  }
  throw new Error(`Server did not start within ${timeoutMs}ms`);
}

describe('Next.js production server', () => {
  beforeAll(async () => {
    serverProcess = spawn(
      process.execPath,
      ['node_modules/next/dist/bin/next', 'start', '-p', String(PORT)],
      {
        stdio: 'ignore',
      },
    );
    await waitForServer(BASE_URL);
  }, 20000);

  afterAll(async () => {
    if (serverProcess && !serverProcess.killed) {
      await new Promise((resolve) => {
        serverProcess.once('exit', resolve);
        serverProcess.kill('SIGTERM');
      });
    }
  });

  it('returns 200 and shows "Em construção" on home', async () => {
    const response = await fetch(`${BASE_URL}/`);
    const body = await response.text();

    expect(response.status).toBe(200);
    expect(body).toMatch(/Em construção/i);
  });

  it('returns 404 for a non-existent route', async () => {
    const response = await fetch(`${BASE_URL}/endereco-que-nao-existe`);

    expect(response.status).toBe(404);
  });
});
