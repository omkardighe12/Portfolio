import 'dotenv/config';
import express from 'express';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import contactHandler from './api/contact.js';

const app = express();
const port = Number(process.env.PORT) || 3001;
const publicDirectory = path.join(path.dirname(fileURLToPath(import.meta.url)), 'dist');

app.use(express.json({ limit: '10kb' }));

app.post('/api/contact', contactHandler);

app.use(express.static(publicDirectory));
app.use((request, response, next) => {
  response.sendFile(path.join(publicDirectory, 'index.html'), (error) => {
    if (error) next(error);
  });
});

app.listen(port, () => {
  console.log(`Portfolio server listening on port ${port}`);
});
