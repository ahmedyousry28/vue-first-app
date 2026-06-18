<script setup>
import { RouterView } from 'vue-router'
import Footer from './components/shared/Footer.vue'
import NavBar from './components/shared/NavBar.vue'
import './style.css'
import { productsData } from '@/data/index.js'
import { ref } from 'vue'
const products = ref(productsData)
const handleBuy = (id) => {
  const product = products.value.find((p) => p.id == id)
  if (product.stock > 0) {
    product.stock--
  }
  // const index = products.value.findIndex((p) => p.id == id)
  // products.value[index].stock--
}
</script>

<template>
  <div class="flex flex-col relative min-h-screen h-auto">
    <NavBar />
    <RouterView :products="products" @buy="handleBuy" />
    <Footer />
  </div>
</template>

<style scoped></style>
