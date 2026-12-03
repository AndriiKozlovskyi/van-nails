<script setup lang="ts">
import { reviews } from '~/data/reviews'
</script>

<template>
  <section class="py-16 md:py-[112px] px-5 bg-[#fbf2ed]">
    <div class="max-w-[1200px] mx-auto">
      <SectionHeading eyebrow="Bewertungen" title="Was Kundinnen sagen" class="mb-14" />
      <!-- TODO: replace with real Google/Treatwell reviews before go-live (data/reviews.ts, also used in JSON-LD) -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <figure
          v-for="review in reviews"
          :key="review.name"
          class="bg-white p-7 rounded-xl flex flex-col"
          style="box-shadow: 0 10px 40px -15px rgba(201,146,138,0.25);"
        >
          <div class="flex text-[#7a5821] mb-4" role="img" :aria-label="`${review.rating} von 5 Sternen`">
            <MsIcon v-for="n in review.rating" :key="n" filled class="!text-[20px]">star</MsIcon>
          </div>
          <blockquote class="text-[16px] leading-[26px] italic text-[#514442] flex-grow">„{{ review.text }}“</blockquote>
          <figcaption class="text-[14px] leading-[20px] tracking-[0.1em] font-semibold text-[#1f1b18] mt-6">— {{ review.name }}</figcaption>
        </figure>
      </div>
    </div>
  </section>
</template>
