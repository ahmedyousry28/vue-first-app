<script setup>
import { RouterLink } from 'vue-router'

const props = defineProps({
  product: {
    type: Object,
    required: true,
  },
})
const { image, name, id } = props.product
</script>
<template>
  <div class="card bg-base-100 w-60 h-80 shadow-sm">
    <figure>
      <img :src="image" :alt="name" class="w-full object-center object-fill" />
    </figure>
    <div class="card-body justify-end">
      <h2 class="card-title">{{ name }}</h2>
      <div class="card-actions justify-end">
        <RouterLink :to="`/products/${id}`" class="btn btn-primary">View More</RouterLink>
      </div>
    </div>
  </div>
</template>
