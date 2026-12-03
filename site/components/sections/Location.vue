<script setup lang="ts">
import { site } from '~/data/site'
</script>

<template>
  <section class="py-16 md:py-[112px] scroll-mt-20" id="location">
    <div class="max-w-[1200px] mx-auto px-5">
      <div class="grid md:grid-cols-2 gap-12 md:gap-16 items-center">
        <div>
          <SectionHeading eyebrow="Standort" title="Mitten in Eimsbüttel" heading-id="speakable-hours" align="left" class="mb-6" />
          <p class="text-[18px] leading-[28px] text-[#514442] mb-8">
            <!-- TODO: confirm with client (transit info: U2 Osterstraße, bus lines) -->
            Du findest uns in der Osterstraße 31, mitten in Eimsbüttel – gut erreichbar mit U2 (Osterstraße) und Bus.
          </p>
          <div>
            <div class="flex gap-4">
              <MsIcon class="text-[#80524c]">schedule</MsIcon>
              <div>
                <h3 class="text-[14px] leading-[20px] tracking-[0.1em] font-semibold text-[#80524c] uppercase">Öffnungszeiten</h3>
                <p class="text-[16px] leading-[24px]">{{ site.hours.weekdays }}</p>
                <p class="text-[16px] leading-[24px] text-[#514442]">{{ site.hours.sunday }}</p>
              </div>
            </div>
          </div>
        </div>

        <MapEmbed />
      </div>
    </div>
  </section>
</template>
