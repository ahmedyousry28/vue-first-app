<script setup>
import LoaderSpinner from '@/components/LoaderSpinner.vue'
import ProductDetails from '@/components/products/ProductDetails.vue'
import ProductsList from '@/components/products/ProductsList.vue'
import { useProductsStore } from '@/stores/product'
import { storeToRefs } from 'pinia'
import { onMounted, onUnmounted, watch } from 'vue'

const props = defineProps({
  productId: {
    type: String,
    required: true,
  },
})
const productsStore = useProductsStore()
const { error, isLoading, featuredProduct, relatedProducts } = storeToRefs(productsStore)
const { getAll, getProductsDetails } = productsStore

watch(
  () => props.productId,
  () => getProductsDetails(props.productId),
  {
    immediate: false,
  },
)
onMounted(async () => {
  await getAll()
  getProductsDetails(props.productId)
  console.log(`ProductView mounted for ID: ${props.productId}`)
})
onUnmounted(() => {
  console.log(`ProductView unmounted`)
})
</script>

<template>
  <div v-if="isLoading" class="flex flex-1 justify-center items-center">
    <LoaderSpinner />
  </div>
  <div v-else-if="error" class="flex flex-1 items-center justify-center">
    something went wrong .. please try again later !
  </div>
  <section v-else class="m-6 mb-16">
    <ProductDetails :product="featuredProduct" />
    <ProductsList :title="'related products'" :products="relatedProducts" />
  </section>
</template>
