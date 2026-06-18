<script setup>
import { computed } from 'vue'

const props = defineProps({
  images: {
    type: Array,
    required: true,
  },
})

const calculatedMove = (id, dir) => {
  const length = props.images.length
  if (dir === 'right') {
    return id === length ? '#1' : `#${id + 1}`
  } else {
    return id === 1 ? `#${length}` : `#${id - 1}`
  }
}
</script>
<template>
  <div class="carousel w-full">
    <div v-for="i in images" :id="i.id" class="carousel-item relative w-full">
      <img :src="i.image" class="w-full h-150 object-fit-cover" />
      <div class="absolute left-5 right-5 top-1/2 flex -translate-y-1/2 transform justify-between">
        <a :href="calculatedMove(i.id, 'left')" class="btn btn-circle">❮</a>
        <a :href="calculatedMove(i.id, 'right')" class="btn btn-circle">❮</a>
      </div>
    </div>
  </div>
</template>
