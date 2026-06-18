<script setup>
import { onMounted, onUnmounted } from 'vue'

onMounted(() => {
  console.log(`AboutView mounted`)
})
onUnmounted(() => {
  console.log(`AboutView unmounted`)
})
</script>
<template>
  <div class="flex items-center justify-center flex-1 text-4xl">About page</div>
</template>
