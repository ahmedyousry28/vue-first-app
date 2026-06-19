import { computed, ref } from 'vue'
import { defineStore } from 'pinia'
import useLocalStorage from '@/composables/useLocalStorage'

export const useCartStore = defineStore('cart', () => {
  //state
  const items = useLocalStorage('cart', [])
  //getters

  const totalPrice = computed(() => {
    return items.value.reduce((acc, current) => acc + current.quantity * current.price, 0)
  })
  const totalItems = computed(() => items.value.length)

  //actions
  const addToCart = (product) => {
    console.log(product.stock)
    const existingProduct = items.value.find((i) => i.id == product.id)
    if (existingProduct) {
      if (existingProduct.quantity < product.stock)
        existingProduct.quantity = (existingProduct.quantity || 0) + 1
    } else {
      items.value.push({ id: product.id, name: product.name, price: product.price, quantity: 1 })
    }
  }

  const removeFromCart = (id) => {
    const index = items.value.findIndex((i) => i.id == id)
    items.value.splice(index, 1)
  }

  const clearCart = () => {
    // items.value.splice(0, items.value.length)
    items.value = []
  }

  return { items, totalItems, totalPrice, addToCart, removeFromCart, clearCart }
})
