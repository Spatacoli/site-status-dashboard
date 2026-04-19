import express from 'express';
import path from 'path';
import { checkAll } from './checker';

const app = express();
const PORT = process.env.PORT ?? 3000;

const SITES = [
  { name: 'GitHub',       url: 'https://github.com' },
  { name: 'Google',       url: 'https://google.com' },
  { name: 'npm Registry', url: 'https://registry.npmjs.org' },
  { name: 'Anthropic',    url: 'https://anthropic.com' },
];

app.get('/api/status', async (_req, res) => {
  const statuses = await checkAll(SITES);
  res.json(statuses);
});

app.get('/', (_req, res) => {
  res.sendFile(path.join(__dirname, '..', 'public', 'index.html'));
});

app.listen(PORT, () => {
  console.log(`Dashboard running at http://localhost:${PORT}`);
});

export { app };
