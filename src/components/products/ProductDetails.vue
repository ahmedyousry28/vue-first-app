<script setup>
import { useProductsStore } from '@/stores/product'
import { useCartStore } from '@/stores/cart'
import { computed, toRefs } from 'vue'
import { ShoppingCartIcon } from '@heroicons/vue/16/solid'
const props = defineProps({
  product: {
    type: Object,
    required: true,
  },
})
// const { name, image, badge, description, discount, price, tags, stock } = toRefs(props.product)
// console.log(name.value)
const productsStore = useProductsStore()
const { handleBuy } = productsStore
const cart = useCartStore()
const { addToCart } = cart

const calculatedPrice = computed(() => {
  return ((100 - props.product.discount) / 100) * props.product.price
})
const isInStock = computed(() => props.product.stock > 0)
defineEmits(['buy'])
</script>
<template>
  <div class="card lg:card-side bg-base-100 shadow-sm relative">
    <figure class="w-80 relative h-80">
      <span
        class="bg-red-500 text-white absolute top-2 left-2 p-2 rounded-full w-fit h-fit"
        v-if="product.badge !== ''"
        >{{ product.badge }}</span
      >
      <img :src="product.image" :alt="product.name" class="object-cover" />
    </figure>
    <button
      v-if="isInStock"
      @click="addToCart(product)"
      class="w-8 p-1 absolute top-2 right-2 btn btn-sm btn-circle"
    >
      <ShoppingCartIcon />
    </button>
    <div class="card-body">
      <h2 class="card-title text-3xl">{{ product.name }}</h2>
      <p class="grow-0 text-[#757575]">{{ product.description }}</p>
      <div>
        <span class="line-through p-1 text-xl" v-show="calculatedPrice !== product.price">{{
          product.price
        }}</span>
        <span class="p-1 text-4xl">{{ calculatedPrice }}$</span>
      </div>
      <div v-if="product.tags && product.tags.length > 0" class="flex gap-1">
        <span v-for="tag in product.tags" class="bg-amber-300 p-2 rounded-full"> #{{ tag }} </span>
      </div>
      <div class="mt-auto flex justify-between">
        <span v-if="isInStock" class="text-base">
          available <span class="text-xl font-bold">{{ props.product.stock }}</span> in our store
        </span>
        <span v-else class="text-base text-red-500"> Out of stock </span>
        <button :disabled="!isInStock" class="btn btn-primary" @click="handleBuy(product.id)">
          Buy Now
        </button>
      </div>
    </div>
  </div>
</template>
