<script setup>
import { productsData } from '../../data'
import ProductCard from './ProductCard.vue'
</script>
<template>
  <h3 class="capitalize font-bold text-4xl my-4">related products</h3>
  <div class="flex gap-5">
    <ProductCard v-for="p in productsData" :key="p.id" :product="p" />
  </div>
</template>
