<script setup>
import { useCartStore } from '@/stores/cart'
import { storeToRefs } from 'pinia'

const cart = useCartStore()
const { items, totalPrice } = storeToRefs(cart)
const { removeFromCart, clearCart } = cart
</script>
<template>
  <div class="max-w-5xl mx-auto p-6 flex-1">
    <h1 class="text-2xl text-center font-semibold mb-4">Your Cart</h1>

    <div v-if="items.length === 0" class="py-12 text-center text-gray-500">Your cart is empty.</div>

    <div v-else class="bg-white shadow rounded-lg overflow-hidden">
      <table class="min-w-full divide-y divide-gray-200">
        <thead class="bg-gray-50">
          <tr>
            <th
              class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
            >
              Name
            </th>
            <th
              class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
            >
              Price
            </th>
            <th
              class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
            >
              Quantity
            </th>
            <th
              class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
            >
              total
            </th>
            <th class="px-6 py-3"></th>
          </tr>
        </thead>
        <tbody class="bg-white divide-y divide-gray-200">
          <tr v-for="item in items" :key="item.id">
            <td class="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
              {{ item.name }}
            </td>
            <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-700">
              {{ item.price }}
            </td>
            <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-700">{{ item.quantity }}</td>
            <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-700">
              {{ item.price * item.quantity }}
            </td>
            <td class="px-6 py-4 whitespace-nowrap text-right text-sm">
              <button @click="removeFromCart(item.id)" class="text-red-600">Remove</button>
            </td>
          </tr>
        </tbody>
      </table>

      <div class="px-6 py-4 flex items-center justify-between bg-gray-50">
        <div class="text-lg font-semibold">Total: {{ totalPrice }}</div>
        <div class="flex items-center gap-3">
          <button @click="clearCart" class="btn btn-sm btn-outline">Clear Cart</button>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
table {
  width: 100%;
  border-collapse: collapse;
}
th,
td {
  padding: 8px;
  border: 1px solid #ddd;
}
.cart-total {
  margin-top: 1rem;
  display: flex;
  gap: 1rem;
  align-items: center;
}
</style>
