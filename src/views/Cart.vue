<script setup lang="ts">
import { cart } from '../store/cart'
</script>

<template>
  <div class="p-4">
    <h1 class="text-xl font-bold mb-4">Cart Items</h1>

    <div v-if="cart.items.length === 0">
      Cart is empty
    </div>

    <div v-for="item in cart.items" :key="item.id" class="border p-2 mb-2">
      <div>
      <p>{{ item.title }}</p>
      <p>{{ item.price }}</p>
      </div>

       <button 
        @click="cart.remove(item.id)" 
        class="bg-red-500 text-white px-2"
      >
        Remove
      </button>
    </div>
  </div>
</template>