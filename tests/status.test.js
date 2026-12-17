import { spawn } from 'node:child_process';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';

const PORT = 3001;
const BASE_URL = `http://localhost:${PORT}`;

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

describe('GET /api/v1/status', () => {
  beforeAll(async () => {
    serverProcess = spawn(
      process.execPath,
      [
        '--env-file=.env.development',
        'node_modules/next/dist/bin/next',
        'start',
        '-p',
        String(PORT),
      ],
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

  it('returns 200 with current timestamp and database status', async () => {
    const response = await fetch(`${BASE_URL}/api/v1/status`);
    expect(response.status).toBe(200);

    const responseBody = await response.json();

    const parsedUpdatedAt = new Date(responseBody.updated_at).toISOString();
    expect(responseBody.updated_at).toEqual(parsedUpdatedAt);

    expect(responseBody.dependencies.database.version).toMatch(/^19\./);
    expect(responseBody.dependencies.database.max_connections).toBeGreaterThan(
      0,
    );
    expect(
      responseBody.dependencies.database.opened_connections,
    ).toBeGreaterThanOrEqual(1);
  });
});
