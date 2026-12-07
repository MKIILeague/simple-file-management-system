<script setup>
import { computed } from 'vue';

const props = defineProps({
  note: { type: Object, required: true },
  disabled: { type: Boolean, default: false },
});
defineEmits(['edit', 'delete']);

const dateFormatter = new Intl.DateTimeFormat(undefined, { dateStyle: 'medium', timeStyle: 'short' });
const updatedAt = computed(() => {
  const timestamp = props.note.updated_at;
  if (!timestamp) return null;

  // SQLite stores these timestamps in UTC without a timezone suffix.
  const date = new Date(timestamp.includes(' ') ? `${timestamp.replace(' ', 'T')}Z` : timestamp);
  if (Number.isNaN(date.getTime())) return null;

  return { iso: date.toISOString(), label: dateFormatter.format(date) };
});
</script>

<template>
  <article class="flex h-full flex-col rounded-2xl border border-line bg-white p-5 transition-colors hover:border-stone-300">
    <h2 class="text-lg font-semibold tracking-tight wrap-anywhere">{{ note.title }}</h2>
    <p class="mt-2 line-clamp-3 wrap-anywhere whitespace-pre-wrap text-sm leading-relaxed text-muted">{{ note.content }}</p>
    <footer class="mt-auto pt-5">
      <p v-if="updatedAt" class="text-xs text-muted">Updated <time :datetime="updatedAt.iso">{{ updatedAt.label }}</time></p>
      <div class="mt-3 flex flex-wrap gap-2 border-t border-line pt-3">
        <button class="button button-secondary" type="button" :disabled="disabled" :aria-label="`Edit ${note.title}`" @click="$emit('edit')">Edit</button>
        <button class="button text-red-800 enabled:hover:bg-red-50" type="button" :disabled="disabled" :aria-label="`Delete ${note.title}`" @click="$emit('delete')">Delete</button>
      </div>
    </footer>
  </article>
</template>
