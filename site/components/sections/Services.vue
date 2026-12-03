<script setup lang="ts">
import { services, servicePrice } from '~/data/services'
</script>

<template>
  <section class="py-16 md:py-[112px] bg-[#fbf2ed] scroll-mt-20" id="services">
    <div class="max-w-[1200px] mx-auto px-5">
      <SectionHeading eyebrow="Leistungen" title="Maniküre, Pediküre & Gel-Nägel" class="mb-14" />
      <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
        <a
          v-for="service in services"
          :key="service.id"
          href="#pricing"
          class="service-card bg-[#fff8f5] p-8 rounded-xl group flex flex-col transition duration-300 hover:-translate-y-1.5 focus-visible:-translate-y-1.5 outline-none focus-visible:ring-2 focus-visible:ring-[#80524c]/40"
        >
          <div class="w-14 h-14 bg-[#c9928a]/20 rounded-full flex items-center justify-center mb-6 group-hover:bg-[#c9928a] transition-colors">
            <MsIcon class="text-[#80524c] group-hover:text-white transition-colors">{{ service.icon }}</MsIcon>
          </div>
          <h3 class="text-[20px] leading-[28px] tracking-[0.02em] font-medium text-[#1f1b18] mb-3">{{ service.title }}</h3>
          <p class="text-[16px] leading-[24px] text-[#514442] mb-6 flex-grow">{{ service.description }}</p>
          <div class="flex items-center justify-between pt-5 border-t border-[#ecdcd6]">
            <span class="text-[16px] leading-[24px] font-semibold text-[#80524c]">{{ servicePrice(service) }}</span>
            <span class="text-[14px] leading-[20px] text-[#514442] group-hover:text-[#80524c] transition-colors">
              Preise ansehen <span aria-hidden="true" class="inline-block transition-transform group-hover:translate-x-0.5">→</span>
            </span>
          </div>
        </a>
      </div>
    </div>
  </section>
</template>
