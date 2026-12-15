<template>
  <HomeHero />
  <HomeServices />
  <HomeAbout />
  <HomeArtists :data="artists" :loading="loading" />
  <HomeCoverage />
  <HomeShowcase :data="youtube" :loading="loading" />
  <HomeVenues :data="venues" :loading="loading" />
  <HomeInstagram :data="instagram" :loading="loading" />
  <HomePlaylists :data="playlists" :loading="loading" />
  <HomeGoogleReviews :data="googleReviews" :loading="loading" />
  <HomeLivesets :data="livesets" :loading="loading" />
  <HomeJournal :data="journal" />
  <HomeBookCall />
  <HomeContacts />
</template>

<script setup>
import { computed } from 'vue'
import { useArtistService } from '~/api/services/artists'
import { useInstagramService } from "~/api/services/instagram"
import { useLiveSetService } from "~/api/services/livesets";
import { useVenueService } from "~/api/services/venues"
import { usePlaylistService } from "~/api/services/playlists"
import { useYoutubeService } from '~/api/services/youtube'
import { useGoogleReviewsService } from '~/api/services/googlereviews'
import { useJournalService } from '~/api/services/journal'

useHomeSeo()

const {
  getOrganizationSchema,
  getLocalBusinessSchema,
  getWebsiteSchema,
  injectStructuredData
} = useStructuredData()

injectStructuredData([
  getOrganizationSchema(),
  getLocalBusinessSchema(),
  getWebsiteSchema()
])

const { getSortedArtists } = useArtistService()
const { getPosts } = useInstagramService()
const { getSortedLiveSets } = useLiveSetService()
const { getVenues } = useVenueService()
const { getSortedPlaylists } = usePlaylistService()
const { getVideos: getYoutubeVideos } = useYoutubeService()
const { getReviews: getGoogleReviews } = useGoogleReviewsService()
const { getLatestPosts } = useJournalService()

const { data: homeData, pending: loading, error } = await useAsyncData('home-page-data', async () => {
  const [
    artistsData,
    instagramData,
    livesetsData,
    venuesData,
    playlistsData,
    googleReviewsData,
    youtubeData,
    journalData
  ] = await Promise.all([
    getSortedArtists(),
    getPosts(),
    getSortedLiveSets(),
    getVenues(),
    getSortedPlaylists(),
    getGoogleReviews(),
    getYoutubeVideos(),
    // The journal must never break the home page.
    getLatestPosts(3).catch(() => [])
  ])

  return {
    artists: artistsData,
    instagram: instagramData,
    livesets: livesetsData,
    venues: venuesData,
    playlists: playlistsData,
    googleReviews: googleReviewsData,
    journal: journalData,
    youtube: youtubeData?.data ? youtubeData.data.slice(0, 6) : []
  }
})

const artists = computed(() => homeData.value?.artists ?? [])
const instagram = computed(() => homeData.value?.instagram ?? [])
const livesets = computed(() => homeData.value?.livesets ?? [])
const venues = computed(() => homeData.value?.venues ?? [])
const playlists = computed(() => homeData.value?.playlists ?? [])
const googleReviews = computed(() => homeData.value?.googleReviews ?? [])
const journal = computed(() => homeData.value?.journal ?? [])
const youtube = computed(() => homeData.value?.youtube ?? [])
</script>

<style scoped></style>
