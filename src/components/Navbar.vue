<script setup lang="ts">
import { cart } from '../store/cart'
import { ref } from 'vue'

const dark = ref(false)

function toggleDark() {
  dark.value = !dark.value

  if (dark.value) {
    document.documentElement.classList.add('dark')
  } else {
    document.documentElement.classList.remove('dark')
  }
}
</script>

<template>
  <nav class="bg-blue-500 text-white p-4 flex justify-between items-center">

    <!-- Left -->
    <h1 class="font-bold text-lg">E-Commerce-App</h1>

    <!-- Right -->
    <div class="flex items-center gap-4">

      <router-link to="/" class="hover:underline">Home</router-link>
      <router-link to="/contact" class="hover:underline">Contact</router-link>
      <router-link to="/help" class="hover:underline">Help</router-link>

      <router-link to="/login" class="hover:underline">Login</router-link>
      <router-link 
        to="/signup" 
        class="bg-white text-blue-500 px-3 py-1 rounded"
      >
        Sign Up
      </router-link>

      
      <router-link to="/cart" class="text-xl">
        🛒({{ cart.items.length }})
      </router-link>
      <button 
        @click="toggleDark" 
        class="bg-white text-black px-2 py-1 rounded"
      >
        🌙 Dark/Light 
      </button>
    </div>

    

  </nav>
</template>