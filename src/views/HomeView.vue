<script setup>
import { ref, onMounted } from 'vue'
import MenuPage from '@/components/MenuPage.vue'
import '@/assets/style.css'
import '@/assets/newest.css'
import '@/assets/notificationpage.css'
import '@/assets/more.css'
import '@/assets/upgrade.css'
import '@/assets/search.css'
import '@/assets/project.css'
import '@/assets/postpage.css'

import PostPage from '@/components/PostPage.vue'
import RightcontainerPage from '@/components/RightcontainerPage.vue'
import PopupPage from '@/components/PopupPage.vue'
//==================================
//    popup
//==================================
const isPopupVisible = ref(false)
onMounted(() => {
  setTimeout(() => {
    isPopupVisible.value = true
  }, 1000)
})

const handleClose = () => {
  isPopupVisible.value = false
}
</script>

<template>
  <div class="container">
    <div class="left-right">
      <PostPage />
      <RightcontainerPage />
    </div>
    <MenuPage />
  </div>
  <PopupPage v-if="isPopupVisible" @close="handleClose" />
</template>
