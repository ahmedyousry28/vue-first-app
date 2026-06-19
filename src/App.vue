<script setup>
import { RouterView } from 'vue-router'
import Footer from './components/shared/Footer.vue'
import NavBar from './components/shared/NavBar.vue'
import './style.css'
import { Toaster } from 'vue-sonner'
import 'vue-sonner/style.css'
</script>

<template>
  <Toaster />
  <div class="flex flex-col relative min-h-screen h-auto">
    <NavBar />
    <RouterView />
    <Footer />
  </div>
</template>

<style scoped></style>
