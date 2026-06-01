
<script setup>
import { watch } from 'vue'
import { useRoute } from 'vue-router'
const route = useRoute()
watch(
  () => route.meta,
  (meta) => {
    document.body.style.background = meta?.bg || 'white'
  },
  { immediate: true }
)

</script>
<template>
     <router-view />
       <PopupPage v-if="isPopupVisible" @close="handleClose" />
</template>


