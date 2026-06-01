<script setup>
import { ref, computed, onMounted } from 'vue';
import { NewsData } from '@/data/NewsData.js';

//==================================
//    tab news
//==================================
const activeTabIndex = ref(1);
const activeTarget = ref('all');

const handleTabClick = (index, target) => {
  activeTabIndex.value = index + 1;
  activeTarget.value = target;
};

const filteredPost = computed(() => {
  if (activeTarget.value === 'all') return NewsData.posts;
  return NewsData.posts.filter(post => post.category === activeTarget.value);
});

const hoveredIndex = ref(null);
let timer = null;

const onMouseEnter = (index) => {
  clearTimeout(timer);
  hoveredIndex.value = index;
};

const onMouseLeave = () => {
  timer = setTimeout(() => {
    hoveredIndex.value = null;
  }, 200);
};
</script>

<template>
  <div class="feed" id="feed">
    <div class="post active" :data-active="activeTabIndex">
      <nav class="tab-container">
        <div 
          v-for="(tab, index) in NewsData.tabs" 
          :key="index"
          class="tab"
          :class="{ 'active': activeTarget === tab.target }"
          :data-target="tab.target"
          @click="handleTabClick(index, tab.target)"
        >
          {{ tab.label }}
        </div>
      </nav>
    </div>
    <div 
      v-for="(post, index) in filteredPost" 
      :key="index"
      class="post" 
      :data-category="post.category"
    >
      <div class="header-row">
        <img 
          :src="post.profile" 
          alt="profile" 
          class="profile profile_hover" 
          style="position: relative;"
          @mouseenter="onMouseEnter(index)"
          @mouseleave="onMouseLeave"
        >
        <div class="user-info">
          <h2>
            {{ post.name }}
            <span v-if="post.pro" class="pro">pro</span>
          </h2>
          <p>@{{ post.handle }}</p>
        </div>
      </div>
      <template v-if="hoveredIndex === index">
        <div 
          v-for="(p, pi) in post.popupprofiles" 
          :key="pi"
          class="popup_profile show" 
          @mouseenter="onMouseEnter(index)"
          @mouseleave="onMouseLeave"
        >
          <div class="popup-header">
            <img :src="p.img" alt="img">
            <button>Follow</button>
          </div>
          <h3>{{ p.name }}</h3>
          <p>{{ p.tag }}</p>
          <p class="desc">{{ p.desc }}</p>
        </div>
      </template>
      <div></div>
      <div class="post-text">
        <h2 class="morning">
          <span :class="post.badge === 'red' ? 'milestone-badge-red' : 'milestone-badge'">Milestone</span>
          {{ post.title }}
        </h2>
        <p class="text-read">{{ post.text }}</p>
        <div v-if="post.popup" class="popup">
          <div class="popup-header">
            <img :src="post.popup.img" alt="img">
            <button>Follow</button>
          </div>
          <h3>{{ post.popup.name }}</h3>
          <p>{{ post.popup.tag }}</p>
          <p class="desc">{{ post.popup.desc }}</p>
        </div>
        <div class="icon-3" v-if="activeTarget !== 'unanswered' && post.replycount">
        <div class="icon-1">
          <div class="heart heart-reply-hover">
            <span>Read Post</span>
          </div>
          <div class="heart-reply bg-tranparent-hover">
            <img v-for="(rep, ri) in post.replies" :key="ri" :src="rep.img" alt="">
            <span>{{ post.replycount }}</span>
            <div v-if="post.replyTooltip" class="tooltip-popup">
              <div class="popup-reply">
                <img :src="post.replyTooltip.img" alt="img">
                <button>Follow</button>
              </div>
              <div class="user-info">
                <h2>
                  {{ post.replyTooltip.name }}
                  <span v-if="post.replyTooltip.pro" class="pro-key">PRO</span> 🔒
                </h2>
                <p>@{{ post.replyTooltip.handle }}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      </div>
    </div>
  </div>
</template>