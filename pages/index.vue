<template>
  <Slider />
  <HomeServices :data="services" :loading="loading" />
  <HomeAbout />
  <HomeArtists :data="artists" :loading="loading" />
  <HomePackages :data="packages" :loading="loading" />
  <HomeYoutube :data="youtube" :loading="loading" />
  <HomeLocations :data="locations" :loading="loading" />
  <HomeInstagram :data="instagram" :loading="loading" />
  <HomePlaylists :data="playlists" :loading="loading" />
  <HomeGoogleReviews :data="googleReviews" :loading="loading" />
  <HomeLivesets :data="livesets" :loading="loading" />
  <HomeContacts />
</template>

<script setup>
import { computed } from 'vue'
import { useArtistService } from '~/api/services/artists'
import { useInstagramService } from "~/api/services/instagram"
import { useLiveSetService } from "~/api/services/livesets";
import { useLocationService } from "~/api/services/locations"
import { usePackageService } from '~/api/services/packages'
import { usePlaylistService } from "~/api/services/playlists"
import { useServiceService } from "~/api/services/services"
import { useYoutubeService } from '~/api/services/youtube'
import { useGoogleReviewsService } from '~/api/services/googlereviews'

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

const { getArtists } = useArtistService()
const { getPosts } = useInstagramService()
const { getLiveSets } = useLiveSetService()
const { getLocations } = useLocationService()
const { getPackages } = usePackageService()
const { getPlaylists } = usePlaylistService()
const { getServices } = useServiceService()
const { getVideos: getYoutubeVideos } = useYoutubeService()
const { getReviews: getGoogleReviews } = useGoogleReviewsService()

const { data: homeData, pending: loading, error } = await useAsyncData('home-page-data', async () => {
  const [
    artistsData,
    instagramData,
    livesetsData,
    locationsData,
    packagesData,
    playlistsData,
    googleReviewsData,
    servicesData,
    youtubeData
  ] = await Promise.all([
    getArtists(),
    getPosts(),
    getLiveSets(),
    getLocations(),
    getPackages(),
    getPlaylists(),
    getGoogleReviews(),
    getServices(),
    getYoutubeVideos()
  ])

  return {
    artists: artistsData,
    instagram: instagramData,
    livesets: livesetsData,
    locations: locationsData,
    packages: packagesData,
    playlists: playlistsData,
    googleReviews: googleReviewsData,
    services: servicesData,
    youtube: youtubeData?.data ? youtubeData.data.slice(0, 6) : []
  }
})

const artists = computed(() => homeData.value?.artists ?? [])
const instagram = computed(() => homeData.value?.instagram ?? [])
const livesets = computed(() => homeData.value?.livesets ?? [])
const locations = computed(() => homeData.value?.locations ?? [])
const packages = computed(() => homeData.value?.packages ?? [])
const playlists = computed(() => homeData.value?.playlists ?? [])
const googleReviews = computed(() => homeData.value?.googleReviews ?? [])
const services = computed(() => homeData.value?.services ?? [])
const youtube = computed(() => homeData.value?.youtube ?? [])
</script>

<style scoped></style>
