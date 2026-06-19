<script setup>
import CarouselBanner from '@/components/CarouselBanner.vue'
import LoaderSpinner from '@/components/LoaderSpinner.vue'
import ProductsList from '@/components/products/ProductsList.vue'
import { useProductsStore } from '@/stores/product'
import { storeToRefs } from 'pinia'
import { onMounted, onUnmounted, ref } from 'vue'

const productsStore = useProductsStore()
const { products, isLoading } = storeToRefs(productsStore)
console.log(isLoading.value)
const { getAll } = productsStore

const imageArr = ref([])

onMounted(async () => {
  await getAll()
  imageArr.value = products.value.map((p) => ({
    id: p.id,
    image: p.image,
  }))
  console.log(`HomeView mounted —${products.value.length} products loaded`)
})
onUnmounted(() => {
  console.log(`HomeView unmounted`)
})
</script>

<template>
  <div v-if="isLoading" class="flex flex-1 items-center justify-center">
    <LoaderSpinner />
  </div>
  <div v-else>
    <CarouselBanner :images="imageArr" />
    <ProductsList :title="'our products'" :products="products" />
  </div>
</template>
