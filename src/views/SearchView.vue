<script setup lang="ts">
import MenuPage from '@/components/MenuPage.vue'
import SearchoperaterPage from '@/components/SearchoperaterPage.vue'
import SearchPage from '@/components/SearchPage.vue'
</script>

<template>
  <div class="container">
    <div class="left-right">
      <SearchPage />
      <SearchoperaterPage />
    </div>
    <MenuPage />
  </div>
</template>
