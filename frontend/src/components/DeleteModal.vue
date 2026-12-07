<script setup>
import { onBeforeUnmount, onMounted, useTemplateRef } from 'vue';

const props = defineProps({
  title: { type: String, required: true },
  deleting: { type: Boolean, default: false },
  error: { type: String, default: '' },
});
const emit = defineEmits(['cancel', 'confirm']);
const dialog = useTemplateRef('dialog');

function cancel() {
  if (!props.deleting) emit('cancel');
}

onMounted(() => dialog.value.showModal());
onBeforeUnmount(() => dialog.value.close());
</script>

<template>
  <dialog
    ref="dialog"
    aria-labelledby="delete-heading"
    aria-describedby="delete-description"
    class="m-auto w-[calc(100%-2rem)] max-w-md rounded-2xl border border-line bg-white p-6 text-ink shadow-xl backdrop:bg-stone-950/40"
    @cancel.prevent="cancel"
  >
    <h2 id="delete-heading" class="text-xl font-semibold tracking-tight">Delete note?</h2>
    <p id="delete-description" class="mt-3 wrap-anywhere text-sm leading-relaxed text-muted">
      “{{ title }}” will be permanently deleted.
    </p>
    <p v-if="error" class="mt-4 text-sm text-red-800" role="alert">{{ error }}</p>
    <div class="mt-6 flex flex-wrap justify-end gap-2" :aria-busy="deleting">
      <button class="button button-secondary" type="button" :disabled="deleting" autofocus @click="cancel">Cancel</button>
      <button class="button button-danger" type="button" :disabled="deleting" @click="$emit('confirm')">
        {{ deleting ? 'Deleting…' : 'Delete note' }}
      </button>
    </div>
  </dialog>
</template>
