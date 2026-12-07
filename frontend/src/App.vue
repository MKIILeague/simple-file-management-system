<script setup>
import { computed, nextTick, onMounted, ref, useTemplateRef } from 'vue';
import DeleteModal from './components/DeleteModal.vue';
import NoteCard from './components/NoteCard.vue';
import NoteForm from './components/NoteForm.vue';
import { createNote, deleteNote, getNotes, updateNote } from './services/api.js';

const notes = ref([]);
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
const editorDisabled = computed(() => loading.value || Boolean(loadError.value) || saving.value);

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
}

async function newNote() {
  cancelEdit();
  await nextTick();
  editor.value?.focusTitle();
}

async function startEditing(note) {
  saveError.value = '';
  editingNote.value = note;
  await nextTick();
  editor.value?.focusTitle();
}

async function saveNote(note) {
  if (editorDisabled.value) return;

  const id = editingNote.value?.id;
  saving.value = true;
  saveError.value = '';

  try {
    const saved = id === undefined ? await createNote(note) : await updateNote(id, note);
    notes.value = [saved, ...notes.value.filter((item) => item.id !== saved.id)];
    cancelEdit();
    return true;
  } catch (error) {
    saveError.value = error.message;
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
    noteToDelete.value = null;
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
      <button class="button button-secondary" type="button" :disabled="editorDisabled" @click="newNote">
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
          {{ notes.length }} {{ notes.length === 1 ? 'note' : 'notes' }}
        </p>
      </div>

      <p v-if="loading" class="rounded-2xl border border-line bg-white p-6 text-muted" role="status">Loading notes…</p>
      <div v-else-if="loadError" class="rounded-2xl border border-red-200 bg-white p-6">
        <p class="text-red-800" role="alert">{{ loadError }}</p>
        <button class="button button-secondary mt-4" type="button" @click="loadNotes">Try again</button>
      </div>
      <div v-else-if="!notes.length" class="rounded-2xl border border-dashed border-line bg-white px-6 py-12 text-center">
        <p class="font-semibold">No notes yet</p>
        <p class="mt-1 text-sm text-muted">Create a note to get started.</p>
      </div>
      <ul v-else class="grid gap-4 sm:grid-cols-2" aria-label="Notes">
        <li v-for="note in notes" :key="note.id" class="min-w-0">
          <NoteCard :note="note" :disabled="saving" @edit="startEditing(note)" @delete="confirmDelete(note)" />
        </li>
      </ul>
    </section>

    <NoteForm
      ref="editor"
      :note="editingNote"
      :disabled="editorDisabled"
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
</template>
