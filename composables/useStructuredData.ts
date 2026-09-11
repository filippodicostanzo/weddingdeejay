export const useStructuredData = () => {
    const config = useRuntimeConfig()

    const getOrganizationSchema = () => {
        return {
            '@context': 'https://schema.org',
            '@type': 'Organization',
            'name': 'Wedding Deejay',
            'url': config.public.linkWebSite,
            'logo': `${config.public.linkWebSite}/images/logo.png`,
            'description': 'Wedding DJ e servizi per eventi sulla Costiera Amalfitana. DJ professionisti per matrimoni, feste private e eventi aziendali.',
            'sameAs': [
                config.public.linkFacebook,
                config.public.linkInstagram,
                config.public.linkYoutube,
                config.public.linkTikTok,
                config.public.linkVimeo
            ].filter(Boolean),
            'contactPoint': {
                '@type': 'ContactPoint',
                'telephone': config.public.phone_1,
                'contactType': 'customer service',
                'email': config.public.mail,
                'areaServed': 'IT',
                'availableLanguage': ['Italian', 'English']
            },
            'address': {
                '@type': 'PostalAddress',
                'addressCountry': 'IT',
                'addressRegion': 'Campania',
                'addressLocality': 'Costiera Amalfitana'
            }
        }
    }

    const getLocalBusinessSchema = () => {
        return {
            '@context': 'https://schema.org',
            '@type': 'LocalBusiness',
            'name': 'Wedding Deejay',
            'image': `${config.public.linkWebSite}/images/logo.png`,
            '@id': config.public.linkWebSite,
            'url': config.public.linkWebSite,
            'telephone': config.public.phone_1,
            'priceRange': '€€€',
            'address': {
                '@type': 'PostalAddress',
                'addressCountry': 'IT',
                'addressRegion': 'Campania',
                'addressLocality': 'Costiera Amalfitana'
            },
            'geo': {
                '@type': 'GeoCoordinates',
                'latitude': 40.6333,
                'longitude': 14.6000
            },
            'openingHoursSpecification': {
                '@type': 'OpeningHoursSpecification',
                'dayOfWeek': [
                    'Monday',
                    'Tuesday',
                    'Wednesday',
                    'Thursday',
                    'Friday',
                    'Saturday',
                    'Sunday'
                ],
                'opens': '09:00',
                'closes': '22:00'
            }
        }
    }

    const getWebsiteSchema = () => {
        return {
            '@context': 'https://schema.org',
            '@type': 'WebSite',
            'name': 'Wedding Deejay',
            'url': config.public.linkWebSite,
            'potentialAction': {
                '@type': 'SearchAction',
                'target': {
                    '@type': 'EntryPoint',
                    'urlTemplate': `${config.public.linkWebSite}/search?q={search_term_string}`
                },
                'query-input': 'required name=search_term_string'
            }
        }
    }

    const getBreadcrumbSchema = (items: Array<{ name: string; url: string }>) => {
        return {
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            'itemListElement': items.map((item, index) => ({
                '@type': 'ListItem',
                'position': index + 1,
                'name': item.name,
                'item': `${config.public.linkWebSite}${item.url}`
            }))
        }
    }

    const getEventSchema = (event: {
        name: string
        description: string
        startDate: string
        endDate?: string
        location: {
            name: string
            address?: string
            city?: string
            region?: string
        }
        image?: string
        offers?: {
            price: string
            priceCurrency: string
            availability?: string
            url?: string
        }
    }) => {
        return {
            '@context': 'https://schema.org',
            '@type': 'Event',
            'name': event.name,
            'description': event.description,
            'startDate': event.startDate,
            'endDate': event.endDate || event.startDate,
            'eventStatus': 'https://schema.org/EventScheduled',
            'eventAttendanceMode': 'https://schema.org/OfflineEventAttendanceMode',
            'location': {
                '@type': 'Place',
                'name': event.location.name,
                'address': {
                    '@type': 'PostalAddress',
                    'streetAddress': event.location.address || '',
                    'addressLocality': event.location.city || 'Costiera Amalfitana',
                    'addressRegion': event.location.region || 'Campania',
                    'addressCountry': 'IT'
                }
            },
            'image': [
                event.image || `${config.public.linkWebSite}/images/logo.png`
            ],
            'organizer': {
                '@type': 'Organization',
                'name': 'Wedding Deejay',
                'url': config.public.linkWebSite
            },
            'offers': event.offers ? {
                '@type': 'Offer',
                'price': event.offers.price,
                'priceCurrency': event.offers.priceCurrency || 'EUR',
                'availability': event.offers.availability || 'https://schema.org/InStock',
                'url': event.offers.url || config.public.linkWebSite,
                'validFrom': event.startDate
            } : {
                '@type': 'Offer',
                'price': '0',
                'priceCurrency': 'EUR',
                'availability': 'https://schema.org/InStock',
                'url': config.public.linkWebSite
            }
        }
    }

    const getServiceSchema = (service: {
        name: string
        description: string
        provider?: string
    }) => {
        return {
            '@context': 'https://schema.org',
            '@type': 'Service',
            'serviceType': service.name,
            'description': service.description,
            'provider': {
                '@type': 'Organization',
                'name': service.provider || 'Wedding Deejay',
                'url': config.public.linkWebSite
            },
            'areaServed': {
                '@type': 'Country',
                'name': 'Italy'
            }
        }
    }

    const getPersonSchema = (person: {
        name: string
        jobTitle?: string
        description?: string
        image?: string
    }) => {
        return {
            '@context': 'https://schema.org',
            '@type': 'Person',
            'name': person.name,
            'jobTitle': person.jobTitle || 'DJ',
            'description': person.description,
            'image': person.image,
            'worksFor': {
                '@type': 'Organization',
                'name': 'Wedding Deejay',
            }
        }
    }

    const getAggregateRatingSchema = (rating: {
        ratingValue: number
        reviewCount: number
        bestRating?: number
    }) => {
        return {
            '@context': 'https://schema.org',
            '@type': 'AggregateRating',
            'ratingValue': rating.ratingValue,
            'reviewCount': rating.reviewCount,
            'bestRating': rating.bestRating || 5,
            'worstRating': 1
        }
    }

    const getReviewSchema = (review: {
        author: string
        reviewBody: string
        datePublished: string
        reviewRating: number
    }) => {
        return {
            '@context': 'https://schema.org',
            '@type': 'Review',
            'author': {
                '@type': 'Person',
                'name': review.author
            },
            'reviewBody': review.reviewBody,
            'datePublished': review.datePublished,
            'reviewRating': {
                '@type': 'Rating',
                'ratingValue': review.reviewRating,
                'bestRating': 5,
                'worstRating': 1
            },
            'itemReviewed': {
                '@type': 'LocalBusiness',
                'name': 'Wedding Deejay',
                'image': `${config.public.linkWebSite}/images/logo.png`,
                'address': {
                    '@type': 'PostalAddress',
                    'addressCountry': 'IT',
                    'addressRegion': 'Campania',
                    'addressLocality': 'Costiera Amalfitana'
                },
                'priceRange': '€€€'
            }
        }
    }

    const getOrganizationWithReviews = (reviews: Array<{
        author: string
        reviewBody: string
        datePublished: string
        reviewRating: number
    }>, aggregateRating: {
        ratingValue: number
        reviewCount: number
    }) => {
        return {
            '@context': 'https://schema.org',
            '@type': 'LocalBusiness',
            'name': 'Wedding Deejay',
            'image': `${config.public.linkWebSite}/images/logo.png`,
            '@id': config.public.linkWebSite,
            'url': config.public.linkWebSite,
            'telephone': config.public.phone_1,
            'priceRange': '€€€',
            'address': {
                '@type': 'PostalAddress',
                'addressCountry': 'IT',
                'addressRegion': 'Campania',
                'addressLocality': 'Costiera Amalfitana'
            },
            'aggregateRating': {
                '@type': 'AggregateRating',
                'ratingValue': aggregateRating.ratingValue,
                'reviewCount': aggregateRating.reviewCount,
                'bestRating': 5,
                'worstRating': 1
            },
            'review': reviews.map(r => ({
                '@type': 'Review',
                'author': {
                    '@type': 'Person',
                    'name': r.author
                },
                'reviewBody': r.reviewBody,
                'datePublished': r.datePublished,
                'reviewRating': {
                    '@type': 'Rating',
                    'ratingValue': r.reviewRating,
                    'bestRating': 5,
                    'worstRating': 1
                }
            }))
        }
    }

    const injectStructuredData = (schema: object | object[]) => {
        const schemas = Array.isArray(schema) ? schema : [schema]

        useHead({
            script: schemas.map(s => ({
                type: 'application/ld+json',
                children: JSON.stringify(s)
            }))
        })
    }

    return {
        getOrganizationSchema,
        getLocalBusinessSchema,
        getWebsiteSchema,
        getBreadcrumbSchema,
        getEventSchema,
        getServiceSchema,
        getPersonSchema,
        getAggregateRatingSchema,
        getReviewSchema,
        getOrganizationWithReviews,
        injectStructuredData
    }
}
