<script setup>
import { watch } from 'vue';

const props = defineProps({
  notification: { type: Object, default: null },
});
const emit = defineEmits(['dismiss']);

watch(() => props.notification, (notification, _previous, onCleanup) => {
  if (notification?.type !== 'success') return;

  const timeout = setTimeout(() => emit('dismiss'), 5000);
  onCleanup(() => clearTimeout(timeout));
});
</script>

<template>
  <p class="sr-only" role="status">
    {{ notification?.type === 'success' ? notification.message : '' }}
  </p>
  <div
    v-if="notification"
    class="fixed inset-x-4 bottom-4 z-10 flex items-center justify-between gap-4 rounded-xl border p-3 pl-4 shadow-lg sm:right-6 sm:bottom-6 sm:left-auto sm:w-80"
    :class="notification.type === 'error' ? 'border-red-200 bg-red-50 text-red-900' : 'border-green-200 bg-green-50 text-green-900'"
  >
    <p class="text-sm font-semibold">{{ notification.message }}</p>
    <button class="button button-secondary" type="button" @click="emit('dismiss')">Dismiss</button>
  </div>
</template>
