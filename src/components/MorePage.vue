<script setup>
import { MoreData } from "@/data/MoreData.js"
</script>

<template>
<div class="left-right-more">
<div class="feed-more m-border">
<div class="post-more post-line-more">
<div class="grid-more">
    <template v-for="(item, index) in MoreData.grid" :key="index">
    <div
        v-if="item.spacer"
        class="grid-spacer"
    ></div>
    <div
        v-else
        class="card-grid"
    >
        {{ item.label }}
    </div>
    </template>
</div>
</div>
</div>
<div class="sidebar-right"></div>
</div>
</template>
