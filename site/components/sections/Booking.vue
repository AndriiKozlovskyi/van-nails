<script setup lang="ts">
import { site } from '~/data/site'
</script>

<template>
  <section class="py-16 md:py-[112px] bg-[#c9928a]/10">
    <div class="max-w-[1200px] mx-auto px-5 text-center">
      <div class="max-w-2xl mx-auto">
        <SectionHeading eyebrow="Buchung" title="Termin per WhatsApp" heading-id="speakable-booking" class="mb-6" />
        <p class="text-[18px] leading-[30px] text-[#514442] mb-10">
          Bei Vãn Nails läuft die Terminbuchung direkt per WhatsApp. Du schreibst, nennst deinen Wunschtermin und die gewünschte Leistung. Die Bestätigung kommt direkt zurück — schriftlich, per WhatsApp, damit du genau weißt, wann du drankommst.
        </p>
        <div class="inline-flex flex-col items-center gap-4">
          <WhatsAppLink class="btn-primary">
            Termin per WhatsApp
          </WhatsAppLink>
          <div class="flex items-center gap-2 px-4 py-2 bg-white rounded-full shadow-sm">
            <span class="w-2 h-2 bg-green-500 rounded-full animate-pulse" aria-hidden="true"></span>
            <span class="text-[14px] leading-[20px] tracking-[0.1em] font-semibold text-[#514442]">{{ site.availability }}</span>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
