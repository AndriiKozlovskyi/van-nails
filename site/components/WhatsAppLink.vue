<script setup lang="ts">
import { whatsappLink } from '~/data/site'
</script>

<template>
  <a :href="whatsappLink" target="_blank" rel="noopener noreferrer"><slot /></a>
</template>
