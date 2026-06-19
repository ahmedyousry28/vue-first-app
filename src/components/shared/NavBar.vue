<script setup>
import { RouterLink } from 'vue-router'
import { computed } from 'vue'
import { useCartStore } from '@/stores/cart'
import { ShoppingCartIcon } from '@heroicons/vue/16/solid'
import { storeToRefs } from 'pinia'

const navLinks = [
  { title: 'Home', to: '/' },
  { title: 'About', to: '/about' },
]

const cart = useCartStore()
const { totalItems } = storeToRefs(cart)
</script>
<template>
  <div class="navbar bg-base-100 shadow-sm">
    <div class="navbar-start">
      <div class="dropdown">
        <div tabindex="0" role="button" class="btn btn-ghost btn-circle">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            class="h-5 w-5"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M4 6h16M4 12h16M4 18h7"
            />
          </svg>
        </div>
        <ul
          tabindex="-1"
          class="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow"
        >
          <li v-for="link in navLinks">
            <RouterLink :to="link.to">{{ link.title }}</RouterLink>
          </li>
        </ul>
      </div>
    </div>
    <div class="navbar-center">
      <a class="btn btn-ghost text-xl">daisyUI</a>
    </div>
    <div class="navbar-end">
      <button class="btn btn-ghost btn-circle">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          class="h-5 w-5"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke-width="2"
            d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
          />
        </svg>
      </button>
      <div class="relative">
        <RouterLink to="/cart" class="btn btn-ghost btn-circle w-7">
          <ShoppingCartIcon />
        </RouterLink>
        <span v-if="totalItems > 0" class="w-2 h-2 absolute right-0 top-0">{{ totalItems }}</span>
      </div>
    </div>
  </div>
</template>
