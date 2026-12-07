<script setup>
import { ref, useTemplateRef, watch } from 'vue';

const props = defineProps({
  note: { type: Object, default: null },
  saveDisabled: { type: Boolean, default: false },
  saving: { type: Boolean, default: false },
  error: { type: String, default: '' },
  save: { type: Function, required: true },
});
defineEmits(['cancel']);

const title = ref('');
const content = ref('');
const titleInput = useTemplateRef('titleInput');

function reset(note = null) {
  title.value = note?.title ?? '';
  content.value = note?.content ?? '';
}

watch(() => props.note, reset, { immediate: true });

function focusTitle() {
  titleInput.value?.focus();
}

async function submit() {
  if (props.saveDisabled || !title.value.trim() || !content.value.trim()) return;
  const saved = await props.save({ title: title.value.trim(), content: content.value });
  if (saved) reset();
}

defineExpose({ focusTitle });
</script>

<template>
  <section class="min-w-0 rounded-2xl border border-line bg-white p-5 sm:p-6 lg:sticky lg:top-6" aria-labelledby="editor-heading">
    <h2 id="editor-heading" class="text-xl font-semibold tracking-tight">{{ note ? 'Edit note' : 'New note' }}</h2>
    <form class="mt-5 space-y-4" :aria-busy="saving" @submit.prevent="submit">
      <div>
        <label for="note-title" class="mb-2 block text-sm font-semibold">Title</label>
        <input id="note-title" ref="titleInput" v-model="title" class="field" type="text" placeholder="Give your note a title" :disabled="saving" required />
      </div>
      <div>
        <label for="note-content" class="mb-2 block text-sm font-semibold">Content</label>
        <textarea id="note-content" v-model="content" class="field min-h-36 resize-y" rows="5" placeholder="Write your note here…" :disabled="saving" required></textarea>
      </div>
      <p v-if="error" class="text-sm text-red-800" role="alert">{{ error }}</p>
      <div class="flex flex-wrap gap-2">
        <button class="button button-primary" type="submit" :disabled="saveDisabled || !title.trim() || !content.trim()">
          {{ saving ? 'Saving…' : note ? 'Save changes' : 'Create note' }}
        </button>
        <button v-if="note" class="button button-secondary" type="button" :disabled="saving" @click="$emit('cancel')">Cancel</button>
      </div>
    </form>
  </section>
</template>
