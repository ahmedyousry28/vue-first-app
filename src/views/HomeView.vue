<script setup>
import CarouselBanner from '@/components/CarouselBanner.vue'
import ProductsList from '@/components/products/ProductsList.vue'
import { onMounted, onUnmounted, ref } from 'vue'
const props = defineProps({
  products: {
    type: Array,
    required: true,
  },
})
const imageArr = ref([])
props.products.map((p) => imageArr.value.push({ id: p.id, image: p.image }))

onMounted(() => {
  console.log(`HomeView mounted —${props.products.length} products loaded`)
})
onUnmounted(() => {
  console.log(`HomeView unmounted`)
})
</script>

<template>
  <CarouselBanner :images="imageArr" />
  <ProductsList :title="'our products'" :products="products" />
</template>
