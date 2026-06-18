<script setup>
import { useRouter } from 'vue-router'
const router = useRouter()
</script>

<template>
  <div class="flex flex-col gap-2 items-center justify-center flex-1 capitalize">
    <h2 class="text-4xl font-bold">404</h2>
    <p class="text-2xl font-semibold text-red-600">page not found</p>
    <button class="p-2 bg-gray-700 rounded-2xl text-white cursor-pointer" @click="router.back()">
      Go Back <
    </button>
  </div>
</template>
