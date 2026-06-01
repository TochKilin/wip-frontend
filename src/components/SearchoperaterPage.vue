<script setup>
import { SearchoperatorData } from '@/data/SearchoperatorData.js'

//==================================
//    bind oject
//==================================
defineProps({
  data: {
    type: Object,
    default: () => SearchoperatorData,
  },
})
</script>

<template>
  <div class="sidebar-right-search">
    <div class="card-search">
      <h3>{{ data.title }}</h3>
      <div class="operator-list">
        <div v-for="(item, index) in data.operator" :key="index" class="operator-item">
          <code>{{ item.code }}</code>
          <p>{{ item.desc }}</p>
        </div>
      </div>
    </div>
  </div>
</template>
