import { ref, computed } from 'vue'
import { defineStore } from 'pinia'
import useQuery from '@/composables/useQuery'

export const useProductsStore = defineStore('products', () => {
  //state
  const products = ref([])
  const isLoading = ref(true)
  const error = ref(null)
  const featuredProduct = ref({})
  const relatedProducts = ref([])

  //getters
  //actions
  const getAll = async () => {
    const {
      data,
      error: errData,
      getData,
      isLoading: loadingData,
    } = useQuery('http://localhost:3000/products')
    await getData()
    products.value = data.value
    isLoading.value = loadingData.value
    error.value = errData.value
  }

  const handleBuy = (id) => {
    const product = products.value.find((p) => p.id == id)
    if (product.stock > 0) {
      product.stock--
    }
    // const index = products.value.findIndex((p) => p.id == id)
    // products.value[index].stock--
  }
  const getProductsDetails = (productId) => {
    featuredProduct.value = products.value.find((p) => p.id == productId)
    relatedProducts.value = products.value.filter((p) => p.id != productId)
  }
  return {
    products,
    getAll,
    isLoading,
    error,
    handleBuy,
    getProductsDetails,
    featuredProduct,
    relatedProducts,
  }
})
