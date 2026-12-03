<script setup lang="ts">
// Decorative Material Symbols icon – always hidden from assistive tech.
defineProps<{ filled?: boolean }>()
</script>

<template>
  <span class="material-symbols-outlined" :class="{ 'ms-filled': filled }" aria-hidden="true"><slot /></span>
</template>
