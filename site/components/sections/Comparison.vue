<script setup lang="ts">
// Neutral wording on purpose (UWG – no disparaging comparisons).
const rows = [
  { label: 'Terminvergabe', ours: 'Feste Termine, keine Wartezeit', theirs: 'Oft Wartezeiten je nach Andrang' },
  { label: 'Atmosphäre', ours: 'Ruhig, ohne Zeitdruck', theirs: 'Je nach Auslastung belebt' },
  { label: 'Hygiene', ours: 'Sterilisierte Instrumente', theirs: 'Je nach Studio unterschiedlich' },
  { label: 'Buchung', ours: 'Per WhatsApp, oft am selben Tag', theirs: 'Meist vor Ort' },
]
</script>

<template>
  <section class="py-16 md:py-[112px] px-5">
    <div class="max-w-[960px] mx-auto">
      <SectionHeading eyebrow="Warum Vãn Nails" title="Terminstudio statt Walk-in" class="mb-12" />
      <div class="grid grid-cols-2 md:grid-cols-[200px_1fr_1fr] gap-px bg-[#e6d6d2] rounded-xl overflow-hidden shadow-sm border border-[#e6d6d2]">
        <!-- Header -->
        <div class="hidden md:block bg-[#fbf2ed]"></div>
        <div class="bg-[#c9928a]/20 p-5 md:p-6 text-center text-[18px] md:text-[20px] leading-[28px] font-medium text-[#80524c]">Vãn Nails Studio</div>
        <div class="bg-[#efe6e2] p-5 md:p-6 text-center text-[18px] md:text-[20px] leading-[28px] font-medium text-[#514442]">Walk-in-Studios</div>
        <!-- Rows -->
        <template v-for="row in rows" :key="row.label">
          <div class="col-span-2 md:col-span-1 bg-[#fbf2ed] px-6 py-3 md:py-6 flex items-center justify-center md:justify-start text-[13px] tracking-[0.14em] uppercase font-semibold text-[#80524c]">
            {{ row.label }}
          </div>
          <div class="bg-white p-5 md:p-6 flex items-center gap-3">
            <MsIcon class="text-[#80524c] shrink-0 !text-[22px]">check</MsIcon>
            <span class="text-[16px] leading-[24px] font-medium text-[#1f1b18]">{{ row.ours }}</span>
          </div>
          <div class="bg-white p-5 md:p-6 flex items-center gap-3">
            <MsIcon class="text-[#b3a7a4] shrink-0 !text-[20px]">close</MsIcon>
            <span class="text-[16px] leading-[24px] text-[#6f6260]">{{ row.theirs }}</span>
          </div>
        </template>
      </div>
    </div>
  </section>
</template>
