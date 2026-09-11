<template>
  <div>
    <Title title="Artists" image="header-artists"/>

    <div class="bg-third">
      <div class="container mx-auto py-24">
        <div v-if="loading">
          <LoadSpinner/>
        </div>
        <div v-else-if="error">Error loading artist data: {{ error.message }}</div>
        <div v-else>
          <ClientOnly>
            <ShuffleGrid :items="artistsData"/>
          </ClientOnly>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { watch } from "vue";
import {useArtistService} from "~/api/services/artists";
import Title from "~/components/Title.vue";

const {getArtists} = useArtistService();

const { data: artistsData, pending: loading, error } = await useAsyncData('artists', () => getArtists())

useArtistsSeo(artistsData.value ?? [], 'list')

watch(artistsData, (newArtists) => {
  if (newArtists?.length) {
    useArtistsSeo(newArtists, 'list');
  }
});
</script>
