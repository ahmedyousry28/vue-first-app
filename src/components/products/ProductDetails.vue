<script setup>
import { computed, ref } from 'vue'

const product = ref({
  id: 1,
  name: 'Cozy Sneakers',
  description: 'High-quality sneakers that go with everything you wear.',
  image:
    'https://www.samedelman.ca/blob/product-images/79910/ec/01/01378/ec0101378_pair_feed1000.jpg',
  badge: 'NEW',
  price: 120,
  discount: 20,
  tags: ['Fashion', 'Casual', 'Sport'],
})
const { name, image, badge, description, discount, price, tags } = product.value

const calculatedPrice = computed(() => {
  return ((100 - discount) / 100) * price
})
</script>
<template>
  <div class="card lg:card-side bg-base-100 shadow-sm">
    <figure class="w-80 relative">
      <span
        class="bg-red-500 text-white absolute top-2 left-2 p-2 rounded-full w-fit h-fit"
        v-if="badge !== undefined"
        >New</span
      >
      <img :src="image" :alt="name" />
    </figure>
    <div class="card-body">
      <h2 class="card-title text-3xl">{{ name }}</h2>
      <p class="grow-0 text-[#757575]">{{ description }}</p>
      <div>
        <span class="line-through p-1 text-xl" v-show="calculatedPrice !== price">{{ price }}</span>
        <span class="p-1 text-4xl">{{ calculatedPrice }}$</span>
      </div>
      <div v-if="tags && tags.length > 0" class="flex gap-1">
        <span v-for="tag in tags" class="bg-amber-300 p-2 rounded-full"> #{{ tag }} </span>
      </div>
      <div class="mt-auto self-end">
        <button class="btn btn-primary">Buy Now</button>
      </div>
    </div>
  </div>
</template>
