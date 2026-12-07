import { Router } from 'express';
import db from '../db.js';

const router = Router();

// Prepare queries once and bind request values as SQL parameters.
const listNotes = db.prepare('SELECT * FROM notes ORDER BY updated_at DESC, id DESC');
const getNote = db.prepare('SELECT * FROM notes WHERE id = ?');
// Use fractional seconds so edits made close together can sort by recency.
const insertNote = db.prepare(`
  INSERT INTO notes (title, content, created_at, updated_at)
  VALUES (@title, @content, STRFTIME('%Y-%m-%d %H:%M:%f', 'now'), STRFTIME('%Y-%m-%d %H:%M:%f', 'now'))
  RETURNING *
`);
const updateNote = db.prepare(`
  UPDATE notes
  SET title = @title, content = @content, updated_at = STRFTIME('%Y-%m-%d %H:%M:%f', 'now')
  WHERE id = @id
  RETURNING *
`);
insertNote.setAllowBareNamedParameters(true);
updateNote.setAllowBareNamedParameters(true);
const deleteNote = db.prepare('DELETE FROM notes WHERE id = ?');

router.param('id', (req, res, next, value) => {
  const id = Number(value);
  if (!/^\d+$/.test(value) || !Number.isSafeInteger(id) || id < 1) {
    return res.status(400).json({ error: 'Note ID must be a positive integer.' });
  }

  req.noteId = id;
  next();
});

function validateNote(req, res, next) {
  const { title, content } = req.body ?? {};
  if (typeof title !== 'string' || !title.trim() ||
      typeof content !== 'string' || !content.trim()) {
    return res.status(400).json({ error: 'Title and content must be non-empty strings.' });
  }

  // Keep the note text as entered, including indentation and trailing newlines.
  req.note = { title: title.trim(), content };
  next();
}

router.get('/', (req, res) => {
  res.json(listNotes.all());
});

router.get('/:id', (req, res) => {
  const note = getNote.get(req.noteId);
  if (!note) {
    return res.status(404).json({ error: 'Note not found.' });
  }

  res.json(note);
});

router.post('/', validateNote, (req, res) => {
  const note = insertNote.get(req.note);
  res.location(`${req.baseUrl}/${note.id}`).status(201).json(note);
});

router.put('/:id', validateNote, (req, res) => {
  const note = updateNote.get({ ...req.note, id: req.noteId });
  if (!note) {
    return res.status(404).json({ error: 'Note not found.' });
  }

  res.json(note);
});

router.delete('/:id', (req, res) => {
  const { changes } = deleteNote.run(req.noteId);
  if (changes === 0) {
    return res.status(404).json({ error: 'Note not found.' });
  }

  res.json({ message: 'Note deleted.' });
});

export default router;
