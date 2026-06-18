<script setup>
import ProductCard from './ProductCard.vue'
const props = defineProps({
  title: {
    type: String,
    required: true,
  },
  products: {
    type: Array,
    required: true,
  },
})
</script>
<template>
  <!-- <h3 class="capitalize font-bold text-4xl my-4">related products</h3> -->
  <h3 class="capitalize font-bold text-4xl my-4">{{ title }}</h3>
  <div class="flex gap-5">
    <ProductCard v-for="p in products" :key="p.id" :product="p" />
  </div>
</template>
