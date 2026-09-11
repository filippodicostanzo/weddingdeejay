<template>
  <Title title="Livesets" image="header-livesets"/>
  <div class="bg-third">
    <div class="container mx-auto py-24">

      <LoadSpinner v-if="loading"/>


      <div v-else-if="error">Error loading reviews data: {{ error.message }}</div>

      <div v-else class="grid grid-cols-1 md:grid-cols-3 gap-4 mt-5 lg:px-0 px-6">
        <div v-for="liveset in livesets"
             :key="liveset.id"
             class="group relative overflow-hidden transition-transform duration-300">
          <NuxtLink :to="`/livesets/${liveset.identifier}`">
            <img :src="liveset.cover.url" :alt="liveset.name">
          </NuxtLink>

        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import LoadSpinner from "~/components/LoadSpinner.vue";
import {useLiveSetService} from "~/api/services/livesets";
import Title from "~/components/Title.vue";
import { watch } from "vue";

const {getLiveSets} = useLiveSetService()

const { data: livesets, pending: loading, error } = await useAsyncData('livesets', () => getLiveSets())

useLiveSetsSeo(livesets.value ?? [], 'list')

watch(livesets, (newLivesets) => {
  if (newLivesets?.length) {
    useLiveSetsSeo(newLivesets, 'list');
  }
});

</script>


<style scoped>

</style>
