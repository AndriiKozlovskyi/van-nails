<script setup lang="ts">
import { site, mapsEmbedUrl } from '~/data/site'

// Two-click solution (DSGVO): the Google iframe is only loaded after the visitor
// opts in, so no data goes to Google on page load and no cookie banner is needed.
// The choice is remembered in localStorage.
// TODO: confirm with client – the Datenschutzerklärung needs a "Google Maps" section before go-live.
const STORAGE_KEY = 'vannails-maps-consent'
const consented = ref(false)
const loaded = ref(false)

onMounted(() => {
  try { consented.value = localStorage.getItem(STORAGE_KEY) === '1' } catch {}
})

function loadMap() {
  consented.value = true
  try { localStorage.setItem(STORAGE_KEY, '1') } catch {}
}
</script>

<template>
  <div>
    <div class="relative rounded-xl overflow-hidden aspect-[4/3] shadow-xl bg-[#f5e4df]">
      <!-- Live map (after opt-in) -->
      <iframe
        v-if="consented"
        :src="mapsEmbedUrl"
        :title="`Karte: ${site.name}, ${site.address.street}, ${site.address.cityLine}`"
        class="absolute inset-0 w-full h-full border-0 transition-opacity duration-500"
        :class="loaded ? 'opacity-100' : 'opacity-0'"
        loading="lazy"
        referrerpolicy="no-referrer-when-downgrade"
        allowfullscreen
        @load="loaded = true"
      />

      <!-- Placeholder / opt-in card -->
      <div
        v-if="!consented || !loaded"
        class="map-card absolute inset-0 flex items-center justify-center p-6 md:p-8"
      >
        <div class="relative z-10 bg-[#fff8f5]/95 rounded-xl shadow-lg px-6 md:px-8 py-7 text-center max-w-[340px] w-full">
          <div class="w-14 h-14 mx-auto mb-4 rounded-full bg-[#80524c] text-white flex items-center justify-center shadow-md shadow-[#80524c]/30">
            <MsIcon filled>location_on</MsIcon>
          </div>
          <p class="font-['EB_Garamond'] text-[24px] leading-[30px] font-medium text-[#1f1b18]">{{ site.name }}</p>
          <p class="text-[16px] leading-[24px] text-[#514442] mt-1">{{ site.address.street }}</p>
          <p class="text-[16px] leading-[24px] text-[#514442] mb-5">{{ site.address.cityLine }}</p>
          <template v-if="!consented">
            <button type="button" class="btn-primary" @click="loadMap">
              <MsIcon class="!text-[18px]">map</MsIcon>
              Karte anzeigen
            </button>
            <p class="text-[12px] leading-[17px] text-[#6f6260] mt-4">
              Beim Laden der Karte werden Daten an Google übertragen.
              <a href="#" class="underline underline-offset-2 hover:text-[#80524c]">Datenschutz</a>
            </p>
          </template>
          <p v-else class="text-[14px] text-[#6f6260]" role="status">Karte wird geladen …</p>
        </div>
      </div>
    </div>

    <!-- Always available, also without loading the map -->
    <div class="mt-4 flex flex-wrap items-center justify-between gap-x-6 gap-y-2 text-[15px] leading-[22px]">
      <span class="flex items-center gap-2 text-[#514442]">
        <MsIcon class="text-[#80524c] !text-[20px]">location_on</MsIcon>
        {{ site.address.street }}, {{ site.address.cityLine }}
      </span>
      <a
        :href="site.mapsUrl"
        target="_blank"
        rel="noopener noreferrer"
        class="inline-flex items-center gap-1.5 font-semibold text-[#80524c] hover:text-[#1f1b18] transition-colors"
      >
        In Google Maps öffnen
        <MsIcon class="!text-[18px]">open_in_new</MsIcon>
      </a>
    </div>
  </div>
</template>
