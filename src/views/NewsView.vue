<script setup lang="ts">
import MenuPage from '@/components/MenuPage.vue';
import NewscontainrightPage from '@/components/NewscontainrightPage.vue';
import NewsPage from '@/components/NewsPage.vue';
</script>
<template>
    <div class="container">
    <div class="left-right">
        <NewsPage/>
        <NewscontainrightPage/>
    </div>
    <MenuPage/>
    </div>
</template>