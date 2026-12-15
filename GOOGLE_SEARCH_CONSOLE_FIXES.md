o mandato un# 🔧 Guida alla Correzione Errori Google Search Console

## ❌ Problemi Rilevati e ✅ Soluzioni

### 1. Dati Strutturati Eventi

#### Errori Critici (BLOCCANO l'apparizione su Google):

**❌ Campo mancante "name"**

```typescript
// ❌ SBAGLIATO
{
  '@type': 'Event',
  // manca il nome!
}

// ✅ CORRETTO
{
  '@type': 'Event',
  'name': 'Matrimonio di Mario e Laura'  // ← OBBLIGATORIO
}
```

**❌ Campo mancante "startDate"**

```typescript
// ❌ SBAGLIATO
{
  '@type': 'Event',
  'name': 'Mio Evento'
  // manca startDate!
}

// ✅ CORRETTO
{
  '@type': 'Event',
  'name': 'Matrimonio di Mario e Laura',
  'startDate': '2025-08-19T17:00:00+02:00'  // ← OBBLIGATORIO formato ISO 8601
}
```

#### Errori Non Critici (ma FORTEMENTE RACCOMANDATI):

**⚠️ Campo mancante "address" (in "location")**

```typescript
// ⚠️ INCOMPLETO
{
  'location': {
    '@type': 'Place',
    'name': 'Costiera Amalfitana'
    // manca address completo!
  }
}

// ✅ COMPLETO
{
  'location': {
    '@type': 'Place',
    'name': 'Villa Querceto',
    'address': {
      '@type': 'PostalAddress',
      'streetAddress': 'Via Example 123',      // ← IMPORTANTE
      'addressLocality': 'Ravello',            // ← IMPORTANTE
      'addressRegion': 'Campania',
      'postalCode': '84010',
      'addressCountry': 'IT'
    }
  }
}
```

**⚠️ Campo mancante "description"**

```typescript
// ✅ Aggiungi sempre
{
  '@type': 'Event',
  'name': 'Pre Wedding Party',
  'description': 'Un antipasto di magia prima del grande giorno. Welcome party con DJ set e animazione.'
}
```

**⚠️ Campo mancante "offers"**

```typescript
// ✅ Fondamentale per eventi a pagamento
{
  '@type': 'Event',
  'offers': {
    '@type': 'Offer',
    'price': '700',
    'priceCurrency': 'EUR',
    'availability': 'https://schema.org/InStock',
    'url': 'https://www.weddingdeejayamalficoast.com/quote',
    'validFrom': '2025-01-15T00:00:00+02:00'
  }
}
```

**⚠️ Campo mancante "image"**

```typescript
// ✅ Le immagini migliorano la visibilità
{
  '@type': 'Event',
  'image': [
    'https://www.weddingdeejayamalficoast.com/images/sunset-cruise.jpg',
    'https://www.weddingdeejayamalficoast.com/images/event-2.jpg'
  ]
}
```

**⚠️ Campo mancante "organizer"**

```typescript
// ✅ Sempre specificare chi organizza
{
  '@type': 'Event',
  'organizer': {
    '@type': 'Organization',
    'name': 'Wedding Deejay',
    'url': 'https://www.weddingdeejayamalficoast.com'
  }
}
```

---

### 2. Snippet di Recensioni

#### Errori Critici:

**❌ Campo mancante "name" (in "author")**

```typescript
// ❌ SBAGLIATO
{
  '@type': 'Review',
  'author': {
    '@type': 'Person'
    // manca il nome!
  }
}

// ✅ CORRETTO
{
  '@type': 'Review',
  'author': {
    '@type': 'Person',
    'name': 'Mario Rossi'  // ← OBBLIGATORIO
  }
}
```

**❌ Tipo di oggetto non valido per campo "itemReviewed"**

```typescript
// ❌ SBAGLIATO - tipo generico o mancante
{
  '@type': 'Review',
  'itemReviewed': {
    '@type': 'Thing',  // ← TROPPO GENERICO!
    'name': 'Wedding Deejay'
  }
}

// ✅ CORRETTO - usa un tipo specifico
{
  '@type': 'Review',
  'itemReviewed': {
    '@type': 'LocalBusiness',  // ← TIPO SPECIFICO!
    'name': 'Wedding Deejay',
    'image': 'https://www.weddingdeejayamalficoast.com/images/logo.png',
    'address': {
      '@type': 'PostalAddress',
      'addressCountry': 'IT',
      'addressRegion': 'Campania',
      'addressLocality': 'Costiera Amalfitana'
    },
    'priceRange': '€€€'
  }
}
```

---

## 📝 Esempi Completi e Corretti

### Esempio Evento Completo (100% conforme)

```typescript
const eventSchema = {
  "@context": "https://schema.org",
  "@type": "Event",

  // CAMPI OBBLIGATORI
  name: "Matrimonio di Mario e Laura",
  startDate: "2025-08-19T17:00:00+02:00",

  // CAMPI FORTEMENTE RACCOMANDATI
  description:
    "Servizio DJ professionale per matrimonio il 19 agosto 2025 con musica dal vivo e intrattenimento personalizzato",
  endDate: "2025-08-20T00:00:00+02:00",

  location: {
    "@type": "Place",
    name: "Costiera Amalfitana",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Porto di Amalfi",
      addressLocality: "Amalfi",
      addressRegion: "Campania",
      postalCode: "84011",
      addressCountry: "IT",
    },
  },

  image: ["https://www.weddingdeejayamalficoast.com/images/sunset-cruise.jpg"],

  organizer: {
    "@type": "Organization",
    name: "Wedding Deejay",
    url: "https://www.weddingdeejayamalficoast.com",
  },

  offers: {
    "@type": "Offer",
    price: "50",
    priceCurrency: "EUR",
    availability: "https://schema.org/InStock",
    url: "https://www.weddingdeejayamalficoast.com/quote",
    validFrom: "2025-01-15T00:00:00+02:00",
  },

  // CAMPI OPZIONALI MA UTILI
  eventStatus: "https://schema.org/EventScheduled",
  eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
  performer: {
    "@type": "Person",
    name: "DJ Filippo Di Costanzo",
  },
};
```

### Esempio Recensione Completa (100% conforme)

```typescript
const reviewSchema = {
  "@context": "https://schema.org",
  "@type": "Review",

  // CAMPI OBBLIGATORI
  author: {
    "@type": "Person",
    name: "Mario Rossi", // ← DEVE ESSERCI
  },

  itemReviewed: {
    "@type": "LocalBusiness", // ← TIPO SPECIFICO, non "Thing"
    name: "Wedding Deejay",
    image: "https://www.weddingdeejayamalficoast.com/images/logo.png",
    address: {
      "@type": "PostalAddress",
      addressCountry: "IT",
      addressRegion: "Campania",
      addressLocality: "Costiera Amalfitana",
    },
    priceRange: "€€€",
  },

  reviewBody:
    "Esperienza fantastica! DJ professionale e musica perfetta per il nostro matrimonio.",
  reviewRating: {
    "@type": "Rating",
    ratingValue: 5,
    bestRating: 5,
    worstRating: 1,
  },
  datePublished: "2025-01-10",
};
```

---

## 🛠️ Come Implementare nel Tuo Sito

### 1. Per Eventi (se hai pagine di eventi specifici)

```vue
<!-- pages/events/[slug].vue -->
<script setup>
const { getEventSchema, injectStructuredData } = useStructuredData();

// Carica i dati dell'evento
const event = ref(null);

onMounted(async () => {
  // Carica evento dal backend
  event.value = await fetchEvent(route.params.slug);

  // Inietta schema
  injectStructuredData(
    getEventSchema({
      name: event.value.name,
      description: event.value.description,
      startDate: event.value.startDate, // formato ISO
      endDate: event.value.endDate,
      location: {
        name: event.value.location.name,
        address: event.value.location.address,
        city: event.value.location.city,
        region: event.value.location.region,
      },
      image: event.value.image,
      offers: {
        price: event.value.price,
        priceCurrency: "EUR",
        availability: "https://schema.org/InStock",
        url: event.value.url,
      },
    })
  );
});
</script>
```

### 2. Per Recensioni (GIÀ IMPLEMENTATO in reviews.vue)

✅ **Già corretto nel file `pages/reviews.vue`**

---

## 🔍 Come Verificare

### 1. Test Rich Results (OBBLIGATORIO)

https://search.google.com/test/rich-results

1. Inserisci URL della pagina
2. Clicca "Test URL"
3. Verifica che non ci siano errori

### 2. Schema Markup Validator

https://validator.schema.org/

1. Copia il JSON-LD
2. Incolla nel validator
3. Verifica conformità

### 3. Google Search Console

1. Vai su "Miglioramenti"
2. Controlla "Eventi" e "Snippet di recensioni"
3. Verifica che gli errori siano risolti (ci vogliono 1-2 settimane dopo il fix)

---

## 📊 Checklist Finale

### Eventi

- [ ] Campo `name` presente
- [ ] Campo `startDate` presente (formato ISO 8601)
- [ ] Campo `description` presente
- [ ] `location.address` completo (città, regione, paese)
- [ ] Campo `image` con URL completo
- [ ] Campo `organizer` presente
- [ ] Campo `offers` con prezzo (se a pagamento)
- [ ] `eventStatus` impostato
- [ ] `endDate` presente (o uguale a startDate)

### Recensioni

- [ ] `author.name` presente
- [ ] `itemReviewed.@type` = "LocalBusiness" (NON "Thing")
- [ ] `itemReviewed.name` presente
- [ ] `itemReviewed.address` completo
- [ ] `reviewBody` presente
- [ ] `reviewRating` presente con valore
- [ ] `datePublished` presente

---

## 🚨 Errori Comuni da Evitare

1. **Date sbagliate**: Usa sempre formato ISO 8601

   - ✅ `2025-08-19T17:00:00+02:00`
   - ❌ `19/08/2025` o `August 19, 2025`

2. **Tipo generico per itemReviewed**:

   - ✅ `LocalBusiness`, `Product`, `Service`
   - ❌ `Thing`

3. **URL relativi invece di assoluti**:

   - ✅ `https://www.weddingdeejayamalficoast.com/images/logo.png`
   - ❌ `/images/logo.png`

4. **Address incompleto**:

   - ✅ Include almeno: locality, region, country
   - ❌ Solo country

5. **Mancanza campi obbligatori**:
   - Controlla SEMPRE con il validator prima del deploy

---

## 📞 Prossimi Passi

1. ✅ **FATTO**: Aggiornato `useStructuredData.ts` con schema corretti
2. ✅ **FATTO**: Aggiornata pagina `reviews.vue` con schema conformi
3. ⏳ **DA FARE**: Se hai eventi specifici, crea pagine dedicate con schema Event
4. ⏳ **DA FARE**: Testa con Rich Results Test
5. ⏳ **DA FARE**: Deploy e attendi validazione Google (1-2 settimane)

---

_File aggiornato: 15 Gennaio 2026_
