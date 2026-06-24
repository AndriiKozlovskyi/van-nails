<script setup lang="ts">
import { ref, onMounted } from 'vue'

// SEO
useSeoMeta({
  title: 'Nagelstudio Hamburg – Maniküre & Gel Nägel | Vãn Nails',
  description: 'Vãn Nails in Hamburg-Eimsbüttel: Maniküre, Pediküre & Gel-Nägel. Pediküre mit French Gel ab 47 € inkl. Massage. Termin per WhatsApp, oft noch am selben Tag.',
  ogTitle: 'Nagelstudio Hamburg – Maniküre & Gel Nägel | Vãn Nails',
  ogDescription: 'Vãn Nails in Hamburg-Eimsbüttel: Maniküre, Pediküre & Gel-Nägel. Pediküre mit French Gel ab 47 € inkl. Massage. Termin per WhatsApp, oft noch am selben Tag.',
  ogType: 'website',
  ogUrl: 'https://vannails-hamburg.de/',
  ogImage: '/images/1.jpg',
})

useHead({
  link: [
    { rel: 'canonical', href: 'https://vannails-hamburg.de/' },
    {
      rel: 'stylesheet',
      href: 'https://fonts.googleapis.com/css2?family=DM+Sans:wght@100..900&family=EB+Garamond:wght@100..900&display=swap',
    },
    {
      rel: 'stylesheet',
      href: 'https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap',
    },
  ],
  script: [
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'LocalBusiness',
            '@id': 'https://vannails-hamburg.de/#localbusiness',
            name: 'Vãn Nails',
            description: 'Nagelstudio in Hamburg-Eimsbüttel: Maniküre, Pediküre und Gel-Nägel. Terminbuchung per WhatsApp, oft noch am selben Tag.',
            url: 'https://vannails-hamburg.de/',
            telephone: '+4915788909077',
            address: {
              '@type': 'PostalAddress',
              streetAddress: 'Osterstraße 31',
              addressLocality: 'Hamburg',
              addressRegion: 'Hamburg',
              postalCode: '20259',
              addressCountry: 'DE',
            },
            geo: {
              '@type': 'GeoCoordinates',
              latitude: 53.5742,
              longitude: 9.9581,
            },
            openingHoursSpecification: [
              {
                '@type': 'OpeningHoursSpecification',
                dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
                opens: '10:00',
                closes: '20:00',
              },
            ],
            priceRange: '€€',
            image: 'https://vannails-hamburg.de/images/1.jpg',
            sameAs: [],
            hasMap: 'https://www.google.com/maps/search/Osterstraße+31,+20259+Hamburg',
            review: [
              {
                '@type': 'Review',
                author: { '@type': 'Person', name: 'Sarah L.' },
                reviewRating: { '@type': 'Rating', ratingValue: '5', bestRating: '5' },
                reviewBody: 'Beste Maniküre in Eimsbüttel! Das Team ist super lieb und arbeitet unglaublich sauber.',
              },
              {
                '@type': 'Review',
                author: { '@type': 'Person', name: 'Melanie K.' },
                reviewRating: { '@type': 'Rating', ratingValue: '5', bestRating: '5' },
                reviewBody: 'Die Pediküre ist ein Traum. Die Massage am Ende macht den Besuch perfekt.',
              },
              {
                '@type': 'Review',
                author: { '@type': 'Person', name: 'Julia M.' },
                reviewRating: { '@type': 'Rating', ratingValue: '5', bestRating: '5' },
                reviewBody: 'Meine Gelnägel halten locker 4 Wochen ohne abzusplittern. Top Qualität!',
              },
              {
                '@type': 'Review',
                author: { '@type': 'Person', name: 'Anna-Lena S.' },
                reviewRating: { '@type': 'Rating', ratingValue: '5', bestRating: '5' },
                reviewBody: 'War heute zum ersten Mal da. Sehr freundlich, schickes Studio und tolles Ergebnis.',
              },
            ],
            aggregateRating: {
              '@type': 'AggregateRating',
              ratingValue: '5',
              reviewCount: '4',
            },
          },
          {
            '@type': 'Service',
            '@id': 'https://vannails-hamburg.de/#service-maniküre',
            serviceType: 'Maniküre',
            provider: { '@id': 'https://vannails-hamburg.de/#localbusiness' },
            areaServed: { '@type': 'City', name: 'Hamburg' },
            description: 'Klassische Maniküre und Shellac Maniküre für gepflegte Hände.',
            offers: {
              '@type': 'Offer',
              priceSpecification: {
                '@type': 'PriceSpecification',
                price: '25',
                priceCurrency: 'EUR',
                minPrice: '25',
              },
            },
          },
          {
            '@type': 'Service',
            '@id': 'https://vannails-hamburg.de/#service-pediküre',
            serviceType: 'Pediküre',
            provider: { '@id': 'https://vannails-hamburg.de/#localbusiness' },
            areaServed: { '@type': 'City', name: 'Hamburg' },
            description: 'Wellness Pediküre inklusive entspannender Massage, mit und ohne French Gel.',
            offers: {
              '@type': 'Offer',
              priceSpecification: {
                '@type': 'PriceSpecification',
                price: '38',
                priceCurrency: 'EUR',
                minPrice: '38',
              },
            },
          },
          {
            '@type': 'Service',
            '@id': 'https://vannails-hamburg.de/#service-gel',
            serviceType: 'Gel-Nägel',
            provider: { '@id': 'https://vannails-hamburg.de/#localbusiness' },
            areaServed: { '@type': 'City', name: 'Hamburg' },
            description: 'Gel-Nageldesign, Modellage und Aufbau. Langanhaltende Brillanz und Stabilität.',
            offers: {
              '@type': 'Offer',
              priceSpecification: {
                '@type': 'PriceSpecification',
                price: '45',
                priceCurrency: 'EUR',
                minPrice: '45',
              },
            },
          },
          {
            '@type': 'FAQPage',
            '@id': 'https://vannails-hamburg.de/#faq',
            mainEntity: [
              {
                '@type': 'Question',
                name: 'Was kostet eine Pediküre mit French Gel in Hamburg?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'Pediküre mit French Gel kostet bei Vãn Nails ab 47 € und beinhaltet eine Massage.',
                },
              },
              {
                '@type': 'Question',
                name: 'Ist die Massage bei der Pediküre im Preis inbegriffen bei Vãn Nails?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'Ja, die Massage ist bei der Pediküre im Preis enthalten.',
                },
              },
              {
                '@type': 'Question',
                name: 'Welches Nagelstudio in Hamburg hat noch heute einen Termin frei?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'Kurzfristige Buchungen sind möglich: Oft ist noch am selben Tag ein Termin bei Vãn Nails frei. Am schnellsten geht die Anfrage direkt per WhatsApp an +4915788909077.',
                },
              },
              {
                '@type': 'Question',
                name: 'Muss ich bei Vãn Nails lange warten, wenn ich einen Termin habe?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'Nein. Der Einlass erfolgt pünktlich zum vereinbarten Termin. Es gibt keine Wartezeit im Eingangsbereich.',
                },
              },
              {
                '@type': 'Question',
                name: 'Welche Öffnungszeiten hat Vãn Nails in Hamburg-Eimsbüttel?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'Vãn Nails ist von Montag bis Samstag von 10 bis 20 Uhr erreichbar — sechs Tage die Woche. Sonntags bleibt das Studio geschlossen.',
                },
              },
            ],
          },
          {
            '@type': 'BreadcrumbList',
            '@id': 'https://vannails-hamburg.de/#breadcrumb',
            itemListElement: [
              {
                '@type': 'ListItem',
                position: 1,
                name: 'Startseite',
                item: 'https://vannails-hamburg.de/',
              },
            ],
          },
          {
            '@type': 'SpeakableSpecification',
            cssSelector: ['#speakable-pricing', '#speakable-hours', '#speakable-booking'],
          },
        ],
      }),
    },
  ],
})

// Content variables
const brandName = 'Vãn Nails'
const tagline = 'Eimsbüttel, Hamburg'
const heroHeadline = 'Schönheit bis in die'
const heroHeadlineAccent = 'Fingerspitzen.'
const heroBody = 'Du suchst ein Nagelstudio in Hamburg, das sauber arbeitet, pünktlich anfängt und auch kurzfristig einen Termin hat. Vãn Nails in Eimsbüttel bietet genau das — ohne lange Wartezeiten, ohne unklare Preise.'
const heroCtaLabel = 'JETZT TERMIN SICHERN'
const heroAvailability = 'Oft noch heute Termin frei'
const whatsappLink = 'https://wa.me/4915788909077'
const whatsappNumber = '+4915788909077'

const navLinks = [
  { label: 'Leistungen', href: '#services' },
  { label: 'Preise', href: '#pricing' },
  { label: 'Über Uns', href: '#about' },
  { label: 'Standort', href: '#location' },
]

const navCtaLabel = 'Termin per WhatsApp'

// Services Section
const servicesSectionHeading = 'Maniküre, Pediküre & Gel-Nägel in Hamburg-Eimsbüttel'
const services = [
  {
    icon: 'spa',
    title: 'Klassische Maniküre',
    description: 'Gepflegte Hände durch präzise Nagelhautentfernung, Formgebung und auf Wunsch hochwertigen Farblack.',
    price: 'Ab 25 €',
  },
  {
    icon: 'footprint',
    title: 'Wellness Pediküre',
    description: 'Entspannung pur mit Fußbad, Peeling, Hornhautbehandlung und einer wohltuenden Massage.',
    price: 'Ab 38 €',
  },
  {
    icon: 'brush',
    title: 'Gel-Nageldesign',
    description: 'Langanhaltende Brillanz und Stabilität. Von natürlicher Verstärkung bis zu kunstvollem Nail-Art.',
    price: 'Ab 45 €',
  },
]

// Pricing Section
const pricingSectionHeading = 'Preise: Was kostet Maniküre, Pediküre oder Gel-Nägel bei Vãn Nails?'
const featuredPriceTitle = 'Pediküre mit French Gel'
const featuredPriceSubtitle = 'Inklusive entspannender Massage'
const featuredPrice = 'ab 47 €'

const priceItems = [
  { name: 'Gel-Neumodellage (Natur)', price: '45 €' },
  { name: 'Gel auffüllen', price: '38 €' },
  { name: 'Shellac Maniküre', price: '35 €' },
  { name: 'Nagelreparatur (pro Nagel)', price: '5 €' },
]

// Booking Section
const bookingSectionHeading = 'Termin per WhatsApp – so einfach geht die Buchung'
const bookingBody = 'Bei Vãn Nails läuft die Terminbuchung direkt per WhatsApp. Du schreibst, nennst deinen Wunschtermin und die gewünschte Leistung. Die Bestätigung kommt direkt zurück — schriftlich, per WhatsApp, damit du genau weißt, wann du drankommst. Kurzfristige Buchungen sind möglich: Oft ist noch am selben Tag ein Termin bei Vãn Nails frei.'
const bookingCtaLabel = 'Termin per WhatsApp'
const bookingAvailability = 'Oft noch heute Termin frei'

// Comparison Section
const comparisonHeading = 'Terminstudio vs. Walk-in: Was ist der Unterschied in Hamburg?'
const comparisonColLeft = 'Vãn Nails Studio'
const comparisonColRight = 'Herkömmliche Walk-ins'

const comparisonRows = [
  {
    leftIcon: 'check_circle',
    leftTitle: 'Individuelle Terminvergabe',
    leftSub: 'Keine Massenabfertigung',
    rightIcon: 'cancel',
    rightTitle: 'Oft lange Wartezeiten',
    rightSub: 'Hektische Atmosphäre',
  },
  {
    leftIcon: 'check_circle',
    leftTitle: 'Modernste Hygiene',
    leftSub: 'Sterilisierte Instrumente',
    rightIcon: 'cancel',
    rightTitle: 'Standard-Sauberkeit',
    rightSub: 'Masseninstrumente',
  },
]

// Location Section
const locationHeading = 'Wo liegt Vãn Nails? Adresse & Öffnungszeiten in Eimsbüttel'
const locationBody = 'Das Studio liegt in Hamburg-Eimsbüttel. Du findest uns in der Osterstraße 31, einer der belebten Straßen im Viertel. Genieße die Ruhe abseits des Trubels, während wir uns um deine Schönheit kümmern.'
const hoursLabel = 'Öffnungszeiten'
const hoursWeekdays = 'Montag – Samstag: 10:00 – 20:00 Uhr'
const hoursSunday = 'Sonntag: Geschlossen'
const addressLabel = 'Adresse'
const addressStreet = 'Osterstraße 31'
const addressCity = '20259 Hamburg-Eimsbüttel'
const mapsLink = 'https://www.google.com/maps/search/Osterstraße+31,+20259+Hamburg'
const mapsLinkLabel = 'In Google Maps öffnen'

// Reviews Section
const reviewsSectionHeading = 'Was Kundinnen über Vãn Nails in Hamburg sagen'
const reviews = [
  {
    name: 'Sarah L.',
    text: '"Beste Maniküre in Eimsbüttel! Das Team ist super lieb und arbeitet unglaublich sauber."',
    image: '/images/1.jpg',
    alt: 'Zufriedene Kundin von Vãn Nails Hamburg',
  },
  {
    name: 'Melanie K.',
    text: '"Die Pediküre ist ein Traum. Die Massage am Ende macht den Besuch perfekt."',
    image: '/images/2.jpg',
    alt: 'Kundin von Vãn Nails Nagelstudio Hamburg Eimsbüttel',
  },
  {
    name: 'Julia M.',
    text: '"Meine Gelnägel halten locker 4 Wochen ohne abzusplittern. Top Qualität!"',
    image: '/images/3.jpg',
    alt: 'Stammkundin Vãn Nails Hamburg',
  },
  {
    name: 'Anna-Lena S.',
    text: '"War heute zum ersten Mal da. Sehr freundlich, schickes Studio und tolles Ergebnis."',
    image: '/images/4.jpg',
    alt: 'Neue Kundin Vãn Nails Hamburg Eimsbüttel',
  },
]

// Footer
const footerTagline = 'Ihr exklusives Terminstudio für professionelle Nagelpflege im Herzen von Hamburg Eimsbüttel.'
const footerStudioLinks = [
  { label: 'Leistungen', href: '#services' },
  { label: 'Preise', href: '#pricing' },
  { label: 'Über Uns', href: '#about' },
]
const footerLegalLinks = [
  { label: 'Impressum', href: '#' },
  { label: 'Datenschutz', href: '#' },
  { label: 'Kontakt', href: '#' },
]
const footerContact1 = 'WhatsApp: +49 157 88909077'
const footerContact2 = 'Instagram: @vannails_hamburg'
const footerCopyright = '© 2024 Vãn Nails Hamburg. All rights reserved.'

// Scroll-based header shadow
const isScrolled = ref(false)
onMounted(() => {
  window.addEventListener('scroll', () => {
    isScrolled.value = window.scrollY > 20
  })
})
</script>

<template>
  <div class="bg-[#fff8f5] text-[#1f1b18] font-['DM_Sans'] selection:bg-[#c9928a] selection:text-[#522c26]">
    <!-- TopNavBar -->
    <header
      :class="[
        'fixed top-0 w-full z-50',
        isScrolled ? 'shadow-md' : 'shadow-sm shadow-[#80524c]/5',
      ]"
      style="background: rgba(255,248,245,0.9); backdrop-filter: blur(12px);"
    >
      <nav class="flex justify-between items-center max-w-[1200px] mx-auto px-5 md:px-6 h-20">
        <div class="flex items-center">
          <span class="font-['EB_Garamond'] text-[32px] leading-[40px] font-medium text-[#80524c]">{{ brandName }}</span>
        </div>
        <div class="hidden md:flex gap-8 items-center">
          <a
            v-for="link in navLinks"
            :key="link.href"
            :href="link.href"
            class="text-[#514442] hover:text-[#80524c] transition-colors duration-200 text-[16px] leading-[24px] font-['DM_Sans']"
          >
            {{ link.label }}
          </a>
        </div>
        <a
          :href="whatsappLink"
          class="bg-[#80524c] text-white px-6 py-2.5 rounded-full text-[14px] leading-[20px] tracking-[0.1em] font-semibold font-['DM_Sans'] active:scale-95 transition-transform duration-200 shadow-md shadow-[#80524c]/20"
        >
          {{ navCtaLabel }}
        </a>
      </nav>
    </header>

    <main class="pt-20">
      <!-- Hero Section -->
      <section class="relative overflow-hidden py-16 md:py-[120px] px-5">
        <div class="max-w-[1200px] mx-auto grid md:grid-cols-2 gap-12 items-center">
          <div class="z-10">
            <span class="bg-[#c2985b] text-[#4c3100] px-3 py-1 rounded-full text-[14px] leading-[20px] tracking-[0.1em] font-semibold font-['DM_Sans'] mb-6 inline-block">
              {{ tagline }}
            </span>
            <h1 class="font-['EB_Garamond'] text-[32px] md:text-[48px] leading-[40px] md:leading-[56px] tracking-[-0.02em] font-medium text-[#1f1b18] mb-6 leading-tight">
              {{ heroHeadline }} <br /><span class="text-[#80524c] italic">{{ heroHeadlineAccent }}</span>
            </h1>
            <p class="text-[18px] leading-[28px] font-['DM_Sans'] font-normal text-[#514442] mb-10 max-w-lg">
              {{ heroBody }}
            </p>
            <div class="flex flex-col sm:flex-row gap-4 items-start sm:items-center">
              <a
                :href="whatsappLink"
                class="bg-[#80524c] text-white px-8 py-4 rounded-full text-[14px] leading-[20px] tracking-[0.1em] font-semibold font-['DM_Sans'] shadow-lg shadow-[#80524c]/20 hover:bg-[#80524c]/90 transition-all"
              >
                {{ heroCtaLabel }}
              </a>
              <div class="flex items-center gap-2 text-[#80524c]">
                <span class="material-symbols-outlined" style="font-variation-settings: 'FILL' 1;">bolt</span>
                <span class="text-[14px] leading-[20px] tracking-[0.1em] font-semibold font-['DM_Sans']">{{ heroAvailability }}</span>
              </div>
            </div>
          </div>
          <div class="relative">
            <div class="aspect-[4/5] rounded-xl overflow-hidden shadow-2xl rotate-2 hover:rotate-0 transition-transform duration-700">
              <NuxtImg
                src="/images/nail2-1774411209019-jcrd4o.webp"
                width="600"
                height="750"
                alt="Professionelle Maniküre mit eleganten mandelförmigen Nägeln in zartem Rosaton – Vãn Nails Hamburg Eimsbüttel"
                class="w-full h-full object-cover"
              />
            </div>
            <div class="absolute -bottom-10 -left-10 w-48 h-48 md:w-64 md:h-64 rounded-xl overflow-hidden border-8 border-[#fff8f5] shadow-xl -rotate-3 hidden md:block">
              <NuxtImg
                src="/images/unnamed.jpg"
                width="256"
                height="256"
                alt="Wellness Pediküre Behandlung im Vãn Nails Nagelstudio Hamburg"
                class="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <!-- Service List Section -->
      <section class="py-16 md:py-[120px] bg-[#fbf2ed]" id="services">
        <div class="max-w-[1200px] mx-auto px-5">
          <div class="text-center mb-16">
            <h2 class="font-['EB_Garamond'] text-[32px] leading-[40px] font-medium text-[#80524c] mb-4">{{ servicesSectionHeading }}</h2>
            <div class="w-24 h-px bg-[#c9928a] mx-auto"></div>
          </div>
          <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div
              v-for="service in services"
              :key="service.title"
              class="bg-[#fff8f5] p-8 rounded-xl group hover:-translate-y-2 transition-all duration-300"
              style="box-shadow: 0 10px 40px -15px rgba(201,146,138,0.15);"
            >
              <div class="w-14 h-14 bg-[#c9928a]/20 rounded-full flex items-center justify-center mb-6 group-hover:bg-[#c9928a] transition-colors">
                <span class="material-symbols-outlined text-[#80524c] group-hover:text-white">{{ service.icon }}</span>
              </div>
              <h3 class="font-['DM_Sans'] text-[20px] leading-[28px] tracking-[0.05em] font-medium text-[#1f1b18] mb-4">{{ service.title }}</h3>
              <p class="text-[16px] leading-[24px] font-['DM_Sans'] font-normal text-[#514442] mb-6">{{ service.description }}</p>
              <div class="text-[14px] leading-[20px] tracking-[0.1em] font-semibold font-['DM_Sans'] text-[#80524c]">{{ service.price }}</div>
            </div>
          </div>
        </div>
      </section>

      <!-- Pricing Accordion -->
      <section class="py-16 md:py-[120px] px-5" id="pricing">
        <div class="max-w-[800px] mx-auto">
          <h2 class="font-['EB_Garamond'] text-[32px] leading-[40px] font-medium text-center text-[#1f1b18] mb-12" id="speakable-pricing">{{ pricingSectionHeading }}</h2>
          <div class="space-y-4">
            <!-- Featured Price -->
            <div class="bg-[#f5ece8] border border-[#c9928a]/20 rounded-xl p-6 flex flex-col md:flex-row justify-between items-center gap-6">
              <div class="flex items-center gap-4">
                <div class="w-12 h-12 bg-[#c2985b]/20 rounded-full flex items-center justify-center">
                  <span class="material-symbols-outlined text-[#7a5821]">star</span>
                </div>
                <div>
                  <span class="font-['DM_Sans'] text-[20px] leading-[28px] tracking-[0.05em] font-medium block">{{ featuredPriceTitle }}</span>
                  <span class="text-[16px] leading-[24px] font-['DM_Sans'] font-normal text-[#514442]">{{ featuredPriceSubtitle }}</span>
                </div>
              </div>
              <div class="bg-[#ffddb0] text-[#291800] px-6 py-3 rounded-xl font-['EB_Garamond'] text-[24px] leading-[32px] font-medium">
                {{ featuredPrice }}
              </div>
            </div>
            <!-- Regular Prices -->
            <div class="divide-y divide-[#d6c2bf]">
              <div
                v-for="item in priceItems"
                :key="item.name"
                class="py-4 flex justify-between items-center"
              >
                <span class="text-[16px] leading-[24px] font-['DM_Sans'] font-normal">{{ item.name }}</span>
                <div class="flex-grow border-b border-dotted border-[#d6c2bf] mx-4"></div>
                <span class="text-[14px] leading-[20px] tracking-[0.1em] font-semibold font-['DM_Sans'] text-[#80524c]">{{ item.price }}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- Booking Flow Section -->
      <section class="py-16 md:py-[120px] bg-[#c9928a]/10">
        <div class="max-w-[1200px] mx-auto px-5 text-center">
          <div class="max-w-2xl mx-auto">
            <h2 class="font-['EB_Garamond'] text-[32px] leading-[40px] font-medium text-[#80524c] mb-6" id="speakable-booking">{{ bookingSectionHeading }}</h2>
            <p class="text-[18px] leading-[28px] font-['DM_Sans'] font-normal text-[#514442] mb-10 leading-relaxed">
              {{ bookingBody }}
            </p>
            <div class="inline-flex flex-col items-center gap-4">
              <a
                :href="whatsappLink"
                class="bg-[#80524c] text-white px-10 py-5 rounded-full font-['DM_Sans'] text-[20px] leading-[28px] tracking-[0.05em] font-medium shadow-xl shadow-[#80524c]/25 hover:scale-105 transition-transform"
              >
                {{ bookingCtaLabel }}
              </a>
              <div class="flex items-center gap-2 px-4 py-2 bg-white rounded-full shadow-sm">
                <span class="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                <span class="text-[14px] leading-[20px] tracking-[0.1em] font-semibold font-['DM_Sans'] text-[#514442]">{{ bookingAvailability }}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- Comparison Table -->
      <section class="py-16 md:py-[120px] px-5">
        <div class="max-w-[900px] mx-auto">
          <h2 class="font-['EB_Garamond'] text-[32px] leading-[40px] font-medium text-center text-[#1f1b18] mb-12">{{ comparisonHeading }}</h2>
          <div class="grid grid-cols-2 gap-px bg-[#d6c2bf] rounded-xl overflow-hidden shadow-sm">
            <!-- Header -->
            <div class="bg-[#c9928a]/20 p-6 text-center font-['DM_Sans'] text-[20px] leading-[28px] tracking-[0.05em] font-medium text-[#80524c]">{{ comparisonColLeft }}</div>
            <div class="bg-[#efe6e2] p-6 text-center font-['DM_Sans'] text-[20px] leading-[28px] tracking-[0.05em] font-medium text-[#514442]">{{ comparisonColRight }}</div>
            <!-- Rows -->
            <template v-for="(row, index) in comparisonRows" :key="index">
              <div :class="index % 2 === 0 ? 'bg-white' : 'bg-[#ffffff]'" class="p-6 flex flex-col items-center text-center">
                <span
                  class="material-symbols-outlined text-green-600 mb-2"
                  style="font-variation-settings: 'FILL' 1;"
                >{{ row.leftIcon }}</span>
                <span class="text-[16px] leading-[24px] font-['DM_Sans'] font-medium">{{ row.leftTitle }}</span>
                <p class="text-[14px] leading-[20px] tracking-[0.1em] font-semibold font-['DM_Sans'] text-[#514442] mt-1">{{ row.leftSub }}</p>
              </div>
              <div :class="index % 2 === 0 ? 'bg-white' : 'bg-[#ffffff]'" class="p-6 flex flex-col items-center text-center">
                <span class="material-symbols-outlined text-[#837371] mb-2">{{ row.rightIcon }}</span>
                <span class="text-[16px] leading-[24px] font-['DM_Sans'] font-medium">{{ row.rightTitle }}</span>
                <p class="text-[14px] leading-[20px] tracking-[0.1em] font-semibold font-['DM_Sans'] text-[#514442] mt-1">{{ row.rightSub }}</p>
              </div>
            </template>
          </div>
        </div>
      </section>

      <!-- Location & Hours -->
      <section class="py-16 md:py-[120px] bg-[#fbf2ed]" id="location">
        <div class="max-w-[1200px] mx-auto px-5">
          <div class="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <h2 class="font-['EB_Garamond'] text-[32px] leading-[40px] font-medium text-[#1f1b18] mb-6" id="speakable-hours">{{ locationHeading }}</h2>
              <p class="text-[18px] leading-[28px] font-['DM_Sans'] font-normal text-[#514442] mb-8">
                {{ locationBody }}
              </p>
              <div class="space-y-6">
                <div class="flex gap-4">
                  <span class="material-symbols-outlined text-[#80524c]">schedule</span>
                  <div>
                    <h4 class="text-[14px] leading-[20px] tracking-[0.1em] font-semibold font-['DM_Sans'] text-[#80524c] uppercase">{{ hoursLabel }}</h4>
                    <p class="text-[16px] leading-[24px] font-['DM_Sans'] font-normal">{{ hoursWeekdays }}</p>
                    <p class="text-[16px] leading-[24px] font-['DM_Sans'] font-normal text-[#514442]">{{ hoursSunday }}</p>
                  </div>
                </div>
                <div class="flex gap-4">
                  <span class="material-symbols-outlined text-[#80524c]">location_on</span>
                  <div>
                    <h4 class="text-[14px] leading-[20px] tracking-[0.1em] font-semibold font-['DM_Sans'] text-[#80524c] uppercase">{{ addressLabel }}</h4>
                    <p class="text-[16px] leading-[24px] font-['DM_Sans'] font-normal">{{ addressStreet }}</p>
                    <p class="text-[16px] leading-[24px] font-['DM_Sans'] font-normal text-[#514442]">{{ addressCity }}</p>
                  </div>
                </div>
              </div>
            </div>
            <div class="rounded-xl overflow-hidden shadow-xl aspect-square relative group">
              <a :href="mapsLink" target="_blank" rel="noopener noreferrer" aria-label="Vãn Nails auf Google Maps öffnen">
                <NuxtImg
                  src="/images/nailsalonteam1-1774432370001-z3onsj.webp"
                  width="600"
                  height="600"
                  alt="Vãn Nails Nagelstudio Osterstraße 31 Hamburg Eimsbüttel"
                  class="w-full h-full object-cover"
                />
                <div class="absolute inset-0 bg-[#80524c]/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <div class="bg-white px-6 py-3 rounded-full text-[14px] leading-[20px] tracking-[0.1em] font-semibold font-['DM_Sans'] text-[#80524c] shadow-lg">{{ mapsLinkLabel }}</div>
                </div>
              </a>
            </div>
          </div>
        </div>
      </section>

      <!-- Customer Reviews -->
      <section class="py-16 md:py-[120px] px-5">
        <div class="max-w-[1200px] mx-auto">
          <h2 class="font-['EB_Garamond'] text-[32px] leading-[40px] font-medium text-center text-[#1f1b18] mb-16">{{ reviewsSectionHeading }}</h2>
          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div
              v-for="review in reviews"
              :key="review.name"
              class="bg-white p-6 rounded-xl flex flex-col"
              style="box-shadow: 0 10px 40px -15px rgba(201,146,138,0.15);"
            >
              <div class="w-16 h-16 rounded-full overflow-hidden mb-6 border-2 border-[#c9928a]/20">
                <NuxtImg
                  :src="review.image"
                  width="64"
                  height="64"
                  :alt="review.alt"
                  class="w-full h-full object-cover"
                />
              </div>
              <div class="flex text-[#7a5821] mb-4">
                <span
                  v-for="n in 5"
                  :key="n"
                  class="material-symbols-outlined"
                  style="font-variation-settings: 'FILL' 1;"
                >star</span>
              </div>
              <p class="text-[16px] leading-[24px] font-['DM_Sans'] font-normal italic text-[#514442] flex-grow">
                {{ review.text }}
              </p>
              <span class="text-[14px] leading-[20px] tracking-[0.1em] font-semibold font-['DM_Sans'] mt-6 block">— {{ review.name }}</span>
            </div>
          </div>
        </div>
      </section>
    </main>

    <!-- Footer -->
    <footer class="bg-[#fbf2ed] w-full py-16 md:py-[120px]">
      <div class="max-w-[1200px] mx-auto px-5 flex flex-col md:flex-row justify-between items-start gap-12">
        <div class="max-w-xs">
          <span class="font-['EB_Garamond'] text-[24px] leading-[32px] font-medium text-[#80524c] block mb-4">{{ brandName }}</span>
          <p class="text-[16px] leading-[24px] font-['DM_Sans'] font-normal text-[#514442] mb-6">
            {{ footerTagline }}
          </p>
          <div class="flex gap-4">
            <a class="text-[#80515a] hover:text-[#80524c] transition-colors" :href="mapsLink" target="_blank" rel="noopener noreferrer" aria-label="Vãn Nails auf Google Maps">
              <span class="material-symbols-outlined">public</span>
            </a>
          </div>
        </div>
        <div class="grid grid-cols-2 md:grid-cols-3 gap-8 md:gap-16">
          <div>
            <h4 class="text-[14px] leading-[20px] tracking-[0.1em] font-semibold font-['DM_Sans'] text-[#80524c] mb-4 uppercase">Studio</h4>
            <ul class="space-y-2">
              <li v-for="link in footerStudioLinks" :key="link.href">
                <a
                  :href="link.href"
                  class="text-[16px] leading-[24px] font-['DM_Sans'] font-normal text-[#514442] hover:text-[#80515a] transition-colors hover:underline decoration-[#c9928a]"
                >{{ link.label }}</a>
              </li>
            </ul>
          </div>
          <div>
            <h4 class="text-[14px] leading-[20px] tracking-[0.1em] font-semibold font-['DM_Sans'] text-[#80524c] mb-4 uppercase">Rechtliches</h4>
            <ul class="space-y-2">
              <li v-for="link in footerLegalLinks" :key="link.label">
                <a
                  :href="link.href"
                  class="text-[16px] leading-[24px] font-['DM_Sans'] font-normal text-[#514442] hover:text-[#80515a] transition-colors hover:underline decoration-[#c9928a]"
                >{{ link.label }}</a>
              </li>
            </ul>
          </div>
          <div>
            <h4 class="text-[14px] leading-[20px] tracking-[0.1em] font-semibold font-['DM_Sans'] text-[#80524c] mb-4 uppercase">Kontakt</h4>
            <p class="text-[16px] leading-[24px] font-['DM_Sans'] font-normal text-[#514442] mb-2">{{ footerContact1 }}</p>
            <p class="text-[16px] leading-[24px] font-['DM_Sans'] font-normal text-[#514442]">{{ footerContact2 }}</p>
          </div>
        </div>
      </div>
      <div class="max-w-[1200px] mx-auto px-5 mt-16 pt-8 border-t border-[#d6c2bf] text-center md:text-left">
        <span class="text-[14px] leading-[20px] tracking-[0.1em] font-semibold font-['DM_Sans'] text-[#514442]">{{ footerCopyright }}</span>
      </div>
    </footer>
  </div>
</template>