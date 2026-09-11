<template>
  <div>
    <Loading />
    <Header/>
    <NuxtPage/>
    <DownloadApp/>
    <Footer/>
    <Copyright/>
    <SideNav/>
    <ScrollToTopButton/>
    <CookieControl locale="en" />
  </div>
</template>

<script setup>
import { onMounted } from 'vue'

onMounted(() => {
  // Aggiungi la classe overflow-y al body
  document.body.classList.add('overflow-y-auto')
})
</script>