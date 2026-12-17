import { Client } from 'pg';

function shouldUseSSL(connectionString) {
  const url = new URL(connectionString);
  if (url.searchParams.get('sslmode') === 'require') {
    return true;
  }
  return url.hostname !== 'localhost' && url.hostname !== '127.0.0.1';
}

async function query(queryObject) {
  const clientConfig = process.env.DATABASE_URL
    ? {
        connectionString: process.env.DATABASE_URL,
        ssl: shouldUseSSL(process.env.DATABASE_URL)
          ? { rejectUnauthorized: false }
          : false,
      }
    : {
        host: process.env.POSTGRES_HOST,
        port: process.env.POSTGRES_PORT,
        user: process.env.POSTGRES_USER,
        database: process.env.POSTGRES_DB,
        password: process.env.POSTGRES_PASSWORD,
      };

  const client = new Client(clientConfig);

  try {
    await client.connect();
    const result = await client.query(queryObject);
    return result;
  } finally {
    await client.end();
  }
}

const database = {
  query,
};

export default database;
