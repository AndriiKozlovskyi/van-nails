<script setup lang="ts">
withDefaults(
  defineProps<{ eyebrow: string; title: string; align?: 'center' | 'left'; headingId?: string }>(),
  { align: 'center' },
)
</script>

<template>
  <div :class="align === 'center' ? 'text-center' : 'text-left'">
    <p class="text-[13px] leading-[20px] tracking-[0.18em] font-semibold uppercase text-[#80524c] mb-3">{{ eyebrow }}</p>
    <h2 :id="headingId" class="font-['EB_Garamond'] text-[32px] md:text-[40px] leading-[40px] md:leading-[48px] font-medium text-[#1f1b18]">
      {{ title }}
    </h2>
  </div>
</template>
