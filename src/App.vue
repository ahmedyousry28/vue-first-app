<script setup>
import ProductsSection from './components/products/productsSection.vue'
import Footer from './components/shared/Footer.vue'
import NavBar from './components/shared/NavBar.vue'
import './style.css'
</script>

<template>
  <div class="flex flex-col relative h-auto">
    <NavBar />
    <ProductsSection />
    <Footer />
  </div>
</template>

<style scoped></style>
