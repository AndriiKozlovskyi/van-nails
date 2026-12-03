<template>
  <section class="py-16 md:py-[112px] bg-[#fbf2ed] px-5 scroll-mt-20" id="about">
    <div class="max-w-[1200px] mx-auto grid md:grid-cols-2 gap-12 md:gap-16 items-center">
      <div class="rounded-xl overflow-hidden shadow-xl aspect-square">
        <!-- TODO: must be a real photo of the Vãn Nails team before go-live (current image is a placeholder). Provide ≥ 1200×1200 (1:1). -->
        <NuxtImg
          src="/images/nailsalonteam1-1774432370001-z3onsj.webp"
          width="548"
          height="548"
          sizes="sm:100vw md:548px"
          fit="cover"
          loading="lazy"
          alt="Das Team von Vãn Nails im Nagelstudio in Hamburg-Eimsbüttel"
          class="w-full h-full object-cover"
        />
      </div>
      <div>
        <SectionHeading eyebrow="Über uns" title="Das Team von Vãn Nails" align="left" class="mb-6" />
        <!-- TODO: confirm with client – "Über uns" facts are placeholders: team size, years of experience ("langjährige Erfahrung"), languages spoken ("Deutsch, Vietnamesisch und Englisch") -->
        <p class="text-[18px] leading-[30px] text-[#514442] mb-5">
          Hinter Vãn Nails steht ein kleines, eingespieltes Team mit langjähriger Erfahrung in Maniküre, Pediküre und Gel-Modellage. Wir nehmen uns für jede Kundin die Zeit, die es braucht — ohne Fließbandgefühl.
        </p>
        <p class="text-[18px] leading-[30px] text-[#514442]">
          Uns ist wichtig, dass du dich auf drei Dinge verlassen kannst: saubere Arbeit, hygienisch aufbereitete Instrumente und Pünktlichkeit. Im Studio sprechen wir Deutsch, Vietnamesisch und Englisch.
        </p>
      </div>
    </div>
  </section>
</template>
