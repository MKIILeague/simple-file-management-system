<script setup>
import { computed, nextTick, onMounted, ref, useTemplateRef } from 'vue';
import DeleteModal from './components/DeleteModal.vue';
import NoteCard from './components/NoteCard.vue';
import NoteForm from './components/NoteForm.vue';
import ToastNotification from './components/ToastNotification.vue';
import { createNote, deleteNote, getNotes, updateNote } from './services/api.js';

const notes = ref([]);
const search = ref('');
const toast = ref(null);
const loading = ref(true);
const loadError = ref('');
const saveError = ref('');
const deleteError = ref('');
const saving = ref(false);
const deleting = ref(false);
const editingNote = ref(null);
const noteToDelete = ref(null);
const editor = useTemplateRef('editor');
const listHeading = useTemplateRef('listHeading');
const searchInput = useTemplateRef('searchInput');
const saveDisabled = computed(() => loading.value || Boolean(loadError.value) || saving.value);
const searchTerm = computed(() => search.value.trim().toLowerCase());
const visibleNotes = computed(() => {
  const term = searchTerm.value;
  if (!term) return notes.value;

  return notes.value.filter(({ title, content }) =>
    title.toLowerCase().includes(term) || content.toLowerCase().includes(term),
  );
});

function clearSearch() {
  search.value = '';
  searchInput.value?.focus();
}

async function loadNotes() {
  loading.value = true;
  loadError.value = '';

  try {
    notes.value = await getNotes();
  } catch (error) {
    loadError.value = error.message;
  } finally {
    loading.value = false;
  }
}

function cancelEdit() {
  editingNote.value = null;
  saveError.value = '';
  if (toast.value?.type === 'error') toast.value = null;
}

async function newNote() {
  cancelEdit();
  await nextTick();
  editor.value?.focusTitle();
}

async function startEditing(note) {
  cancelEdit();
  editingNote.value = note;
  await nextTick();
  editor.value?.focusTitle();
}

async function saveNote(note) {
  if (saveDisabled.value) return;

  const id = editingNote.value?.id;
  saving.value = true;
  saveError.value = '';
  if (toast.value?.type === 'error') toast.value = null;

  try {
    const saved = id === undefined ? await createNote(note) : await updateNote(id, note);
    notes.value = [saved, ...notes.value.filter((item) => item.id !== saved.id)];
    if (id === undefined) search.value = '';
    cancelEdit();
    toast.value = { type: 'success', message: 'Note saved' };
    return true;
  } catch (error) {
    saveError.value = error.message;
    toast.value = { type: 'error', message: 'Could not save the note' };
  } finally {
    saving.value = false;
  }
}

function confirmDelete(note) {
  deleteError.value = '';
  noteToDelete.value = note;
}

async function removeNote() {
  if (deleting.value || !noteToDelete.value) return;

  const { id } = noteToDelete.value;
  deleting.value = true;
  deleteError.value = '';

  try {
    await deleteNote(id);
    if (editingNote.value?.id === id) cancelEdit();
    notes.value = notes.value.filter((note) => note.id !== id);
    if (!notes.value.length) search.value = '';
    noteToDelete.value = null;
    toast.value = { type: 'success', message: 'Note deleted' };
    await nextTick();
    listHeading.value?.focus();
  } catch (error) {
    deleteError.value = error.message;
  } finally {
    deleting.value = false;
  }
}

onMounted(loadNotes);
</script>

<template>
  <header class="border-b border-line bg-white">
    <div class="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-8">
      <div class="flex items-center gap-3 font-semibold">
        <span class="flex size-9 items-center justify-center rounded-xl bg-accent-light" aria-hidden="true">
          <span class="flex h-4 w-3 flex-col gap-0.5 rounded-[3px] border border-accent px-0.5 pt-1">
            <span class="h-px bg-accent"></span>
            <span class="h-px bg-accent"></span>
          </span>
        </span>
        Notes
      </div>
      <button class="button button-secondary" type="button" :disabled="saving" @click="newNote">
        <span class="mr-2 text-lg leading-none text-accent" aria-hidden="true">+</span> New note
      </button>
    </div>
  </header>

  <main class="mx-auto grid max-w-6xl items-start gap-8 px-4 py-8 sm:px-8 sm:py-12 lg:grid-cols-[minmax(0,1fr)_minmax(19rem,23rem)] lg:gap-10">
    <section aria-labelledby="notes-heading" :aria-busy="loading">
      <div class="mb-5 flex flex-wrap items-baseline justify-between gap-2">
        <h1 id="notes-heading" ref="listHeading" tabindex="-1" class="text-3xl font-semibold tracking-tight sm:text-4xl">
          Your notes
        </h1>
        <p v-if="!loading && !loadError" class="text-sm tabular-nums text-muted" role="status">
          <template v-if="searchTerm">{{ visibleNotes.length }} of {{ notes.length }} notes</template>
          <template v-else>{{ notes.length }} {{ notes.length === 1 ? 'note' : 'notes' }}</template>
        </p>
      </div>

      <div v-if="!loading && !loadError && notes.length" class="mb-5">
        <label for="note-search" class="mb-2 block text-sm font-semibold">Search notes</label>
        <input
          id="note-search"
          ref="searchInput"
          v-model="search"
          class="field"
          type="search"
          placeholder="Search by title or content"
        />
      </div>

      <p v-if="loading" class="rounded-2xl border border-line bg-white p-6 text-muted" role="status">Loading notes…</p>
      <div v-else-if="loadError" class="rounded-2xl border border-red-200 bg-white p-6">
        <p class="text-red-800" role="alert">{{ loadError }}</p>
        <p class="mt-2 text-sm text-muted">You can draft a note while you reconnect. Select Try again to re-enable saving.</p>
        <button class="button button-secondary mt-4" type="button" @click="loadNotes">Try again</button>
      </div>
      <div v-else-if="!notes.length" class="rounded-2xl border border-dashed border-line bg-white px-6 py-12 text-center">
        <h2 class="font-semibold">No notes yet</h2>
        <p class="mt-1 text-sm text-muted">Keep track of ideas, reminders, and to-dos in one place.</p>
        <button class="button button-primary mt-5" type="button" :disabled="saving" @click="newNote">
          Create your first note
        </button>
      </div>
      <div v-else-if="!visibleNotes.length" class="rounded-2xl border border-dashed border-line bg-white px-6 py-12 text-center">
        <h2 class="font-semibold">No matching notes</h2>
        <p class="mt-1 text-sm text-muted">Try a different word or clear your search.</p>
        <button class="button button-secondary mt-5" type="button" @click="clearSearch">Clear search</button>
      </div>
      <ul v-else class="grid gap-4 sm:grid-cols-2" aria-label="Notes">
        <li v-for="note in visibleNotes" :key="note.id" class="min-w-0">
          <NoteCard :note="note" :disabled="saving" @edit="startEditing(note)" @delete="confirmDelete(note)" />
        </li>
      </ul>
    </section>

    <NoteForm
      ref="editor"
      :note="editingNote"
      :save-disabled="saveDisabled"
      :saving="saving"
      :error="saveError"
      :save="saveNote"
      @cancel="cancelEdit"
    />

    <DeleteModal
      v-if="noteToDelete"
      :title="noteToDelete.title"
      :deleting="deleting"
      :error="deleteError"
      @cancel="noteToDelete = null"
      @confirm="removeNote"
    />
  </main>
  <ToastNotification :notification="toast" @dismiss="toast = null" />
</template>
