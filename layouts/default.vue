<template>
  <div>
    <Loading />
    <Header/>
    <NuxtPage/>
    <DownloadApp/>
    <Footer/>
    <Copyright/>
    <PolicyModal />
    <SideNav/>
    <ScrollToTopButton/>
    <WhatsAppButton />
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