import { site } from '~/data/site'
import { services, priceById } from '~/data/services'
import { reviews } from '~/data/reviews'

export function useStructuredData() {
  const base = site.url
  const businessId = `${base}#localbusiness`

  const graph = [
    {
      '@type': 'NailSalon',
      '@id': businessId,
      name: site.name,
      description: 'Nagelstudio in Hamburg-Eimsbüttel: Maniküre, Pediküre und Gel-Nägel. Terminbuchung per WhatsApp, oft noch am selben Tag.',
      url: base,
      telephone: site.whatsappNumber,
      address: {
        '@type': 'PostalAddress',
        streetAddress: site.address.street,
        addressLocality: site.address.city,
        addressRegion: 'Hamburg',
        postalCode: site.address.postalCode,
        addressCountry: 'DE',
      },
      geo: { '@type': 'GeoCoordinates', latitude: 53.5742, longitude: 9.9581 },
      openingHoursSpecification: [
        {
          '@type': 'OpeningHoursSpecification',
          dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
          opens: '10:00',
          closes: '20:00',
        },
      ],
      priceRange: '€€',
      image: `${base}images/1.jpg`,
      sameAs: [site.instagramUrl],
      hasMap: site.mapsUrl,
      // TODO: placeholder reviews – replace with real ones (or remove) before go-live.
      review: reviews.map((r) => ({
        '@type': 'Review',
        author: { '@type': 'Person', name: r.name },
        reviewRating: { '@type': 'Rating', ratingValue: String(r.rating), bestRating: '5' },
        reviewBody: r.text,
      })),
      aggregateRating: {
        '@type': 'AggregateRating',
        ratingValue: String(reviews.reduce((s, r) => s + r.rating, 0) / reviews.length),
        reviewCount: String(reviews.length),
      },
    },
    ...services.map((s) => {
      const price = String(priceById(s.priceId).amount)
      return {
        '@type': 'Service',
        '@id': `${base}#service-${s.id}`,
        serviceType: s.schemaType,
        provider: { '@id': businessId },
        areaServed: { '@type': 'City', name: 'Hamburg' },
        description: s.schemaDescription,
        offers: {
          '@type': 'Offer',
          priceSpecification: { '@type': 'PriceSpecification', price, priceCurrency: 'EUR', minPrice: price },
        },
      }
    }),
    {
      '@type': 'FAQPage',
      '@id': `${base}#faq`,
      mainEntity: [
        ['Was kostet eine Pediküre mit French Gel in Hamburg?', 'Pediküre mit French Gel kostet bei Vãn Nails ab 47 € und beinhaltet eine Massage.'],
        ['Ist die Massage bei der Pediküre im Preis inbegriffen bei Vãn Nails?', 'Ja, die Massage ist bei der Pediküre im Preis enthalten.'],
        ['Welches Nagelstudio in Hamburg hat noch heute einen Termin frei?', 'Kurzfristige Buchungen sind möglich: Oft ist noch am selben Tag ein Termin bei Vãn Nails frei. Am schnellsten geht die Anfrage direkt per WhatsApp an +4915788909077.'],
        ['Muss ich bei Vãn Nails lange warten, wenn ich einen Termin habe?', 'Nein. Der Einlass erfolgt pünktlich zum vereinbarten Termin. Es gibt keine Wartezeit im Eingangsbereich.'],
        ['Welche Öffnungszeiten hat Vãn Nails in Hamburg-Eimsbüttel?', 'Vãn Nails ist von Montag bis Samstag von 10 bis 20 Uhr erreichbar — sechs Tage die Woche. Sonntags bleibt das Studio geschlossen.'],
      ].map(([name, text]) => ({ '@type': 'Question', name, acceptedAnswer: { '@type': 'Answer', text } })),
    },
    {
      '@type': 'BreadcrumbList',
      '@id': `${base}#breadcrumb`,
      itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Startseite', item: base }],
    },
    {
      '@type': 'SpeakableSpecification',
      cssSelector: ['#speakable-pricing', '#speakable-hours', '#speakable-booking'],
    },
  ]

  useHead({
    script: [
      {
        type: 'application/ld+json',
        innerHTML: JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }),
      },
    ],
  })
}
