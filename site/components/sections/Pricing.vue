<script setup lang="ts">
import { priceItems, featuredPrice, formatPrice } from '~/data/services'
</script>

<template>
  <section class="py-16 md:py-[112px] px-5 scroll-mt-20" id="pricing">
    <div class="max-w-[800px] mx-auto">
      <SectionHeading eyebrow="Preise" title="Transparente Preise" heading-id="speakable-pricing" class="mb-12" />
      <div class="space-y-6">
        <!-- Featured Price -->
        <div class="bg-[#f5ece8] border border-[#c9928a]/20 rounded-xl p-6 flex flex-col md:flex-row justify-between items-center gap-6">
          <div class="flex items-center gap-4">
            <div class="w-12 h-12 bg-[#c9928a]/25 rounded-full flex items-center justify-center shrink-0">
              <MsIcon class="text-[#80524c]">star</MsIcon>
            </div>
            <div>
              <span class="text-[20px] leading-[28px] tracking-[0.02em] font-medium text-[#1f1b18] block">{{ featuredPrice.name }}</span>
              <span class="text-[16px] leading-[24px] text-[#514442]">{{ featuredPrice.subtitle }}</span>
            </div>
          </div>
          <div class="bg-[#80524c] text-white px-6 py-3 rounded-xl font-['EB_Garamond'] text-[24px] leading-[32px] font-medium whitespace-nowrap">
            {{ formatPrice(featuredPrice) }}
          </div>
        </div>
        <!-- Regular Prices -->
        <ul class="divide-y divide-[#e6d6d2]">
          <li v-for="item in priceItems" :key="item.id" class="py-5 flex justify-between items-baseline">
            <span class="text-[16px] leading-[24px] text-[#1f1b18]">{{ item.name }}</span>
            <span class="flex-grow border-b border-dotted border-[#d6c2bf] mx-4 translate-y-[-4px]" aria-hidden="true"></span>
            <span class="text-[16px] leading-[24px] font-semibold text-[#80524c] whitespace-nowrap">{{ formatPrice(item) }}</span>
          </li>
        </ul>
      </div>
    </div>
  </section>
</template>
