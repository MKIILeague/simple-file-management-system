import { STATUS_CODES } from 'node:http';
import express from 'express';
import cors from 'cors';
import notesRouter from './routes/notes.js';

const app = express();
const port = Number(process.env.PORT || 3000);

app.use(cors());
app.use(express.json());
app.use('/api/notes', notesRouter);

app.use((req, res) => {
  res.status(404).json({ error: 'Route not found.' });
});

// Express forwards errors from the synchronous SQLite handlers here.
app.use((error, req, res, next) => {
  if (res.headersSent) {
    return next(error);
  }

  if (error.type === 'entity.parse.failed') {
    return res.status(400).json({ error: 'Request body must contain valid JSON.' });
  }

  const status = error.status;
  if (Number.isInteger(status) && status >= 400 && status < 500) {
    return res.status(status).json({ error: STATUS_CODES[status] || 'Invalid request.' });
  }

  console.error(error);
  res.status(500).json({ error: 'Internal server error.' });
});

const server = app.listen(port, () => {
  console.log(`Notes API listening on port ${server.address().port}`);
});
