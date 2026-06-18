<script setup>
import ProductDetails from '@/components/products/ProductDetails.vue'
import ProductsList from '@/components/products/ProductsList.vue'
import { onMounted, onUnmounted, ref, watch } from 'vue'

const props = defineProps({
  products: {
    type: Array,
    required: true,
  },
  productId: {
    type: String,
    required: true,
  },
})
const featuredProduct = ref({})
const relatedProducts = ref([])

watch(
  () => props.productId,
  () => {
    featuredProduct.value = props.products.find((p) => p.id == props.productId)
    relatedProducts.value = props.products.filter((p) => p.id != props.productId)
  },
  {
    immediate: true,
  },
)
defineEmits(['buy'])
onMounted(() => {
  console.log(`ProductView mounted for ID: ${props.productId}`)
})
onUnmounted(() => {
  console.log(`ProductView unmounted`)
})
</script>

<template>
  <section class="m-6 mb-16">
    <ProductDetails :product="featuredProduct" @buy="(id) => $emit('buy', id)" />
    <ProductsList :title="'related products'" :products="relatedProducts" />
  </section>
</template>
