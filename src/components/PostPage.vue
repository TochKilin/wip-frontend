<script setup>
import { ref } from 'vue';
import { PostData } from '@/data/PostData.js';
import g7 from '@/assets/images/g7.svg';

//==================================
//    profile hover
//==================================
const hoveredProfileIndex = ref(null);
const hoveredTagIndex = ref(null);
const openMenuIndex = ref(null);
let timeoutId = null;
const delay = 200;

//==================================
//    show popup
//==================================
const showPopup = (type, index) => {
  if (timeoutId) clearTimeout(timeoutId);
  if (type === 'profile') hoveredProfileIndex.value = index;
  if (type === 'content') hoveredTagIndex.value = index;
};

//==================================
//    hide
//==================================
const hidePopup = () => {
  timeoutId = setTimeout(() => {
    hoveredProfileIndex.value = null;
    hoveredTagIndex.value = null;
  }, delay);
};

//==================================
//    open 
//==================================
const toggleMenu = (index) => {
  openMenuIndex.value = openMenuIndex.value === index ? null : index;
};

//==================================
//   close
//==================================
const closeMenu = () => {
  openMenuIndex.value = null;
};

const icons = {
  mute: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><line x1="23" y1="9" x2="17" y2="15"/><line x1="17" y1="9" x2="23" y2="15"/></svg>`,
  similar: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M12 1v4M12 19v4M4.22 4.22l2.83 2.83M16.95 16.95l2.83 2.83M1 12h4M19 12h4M4.22 19.78l2.83-2.83M16.95 7.05l2.83-2.83"/></svg>`,
  share: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/></svg>`,
  report: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"/><line x1="4" y1="22" x2="4" y2="15"/></svg>`
};
</script>

<template>
  <div class="feed" @click="closeMenu">
    <div v-for="(post, index) in PostData" :key="index" class="post-home">
      <div class="profile-container">
        <img
          :src="post.profile"
          alt="profile"
          :class="['profile', { 'profile_hover': post.profilehover }]"
          @mouseenter="showPopup('profile', index)"
          @mouseleave="hidePopup"
        >
        <div
          v-if="post.popupprofile && hoveredProfileIndex === index"
          class="popup_profile show"
          @mouseenter="showPopup('profile', index)"
          @mouseleave="hidePopup"
        >
          <div class="popup-header">
            <img :src="post.popupprofile.img" alt="img">
            <button>Follow</button>
          </div>
          <h1>{{ post.popupprofile.name }}</h1>
          <p>{{ post.popupprofile.tag }}</p>
          <p class="desc">{{ post.popupprofile.desc }}</p>
        </div>
      </div>
      <div class="post-text">
        <div class="header-row-home">
          <div class="user-info">
            <h2>{{ post.name }} <span v-if="post.pro" class="pro">pro</span></h2>
            <p>@{{ post.handle }}</p>
          </div>
          <span
            class="img-wrapper"
            :class="{ 'outline-active': openMenuIndex === index }"
            @click.stop="toggleMenu(index)"
          >
            <img :src="g7" alt="menu" class="menu-3">
          </span>
          <div v-if="openMenuIndex === index" class="dot-menu" @click.stop>
            <div class="dot-item">
              <span class="dot-icon" v-html="icons.mute"></span>
              <span class="dot-text">Mute</span>
              <span class="badge-pro">PRO</span>
            </div>
            <div class="dot-item">
              <span class="dot-icon" v-html="icons.similar"></span>
              <span class="dot-text">Similar todos</span>
            </div>
            <div class="dot-item">
              <span class="dot-icon" v-html="icons.share"></span>
              <span class="dot-text">Share</span>
            </div>
            <div class="dot-item dot-item-report">
              <span class="dot-icon" v-html="icons.report"></span>
              <span class="dot-text">Report</span>
            </div>
          </div>
        </div>
        <div v-for="(line, lIndex) in post.lines" :key="lIndex">
          <h3 class="morning">
            {{ line.text }}
            <a
              v-for="(tag, tIndex) in line.tags" :key="tIndex"
              href="#" class="tag"
              @mouseenter="showPopup('content', index)"
              @mouseleave="hidePopup"
            >
              <img v-if="tag.img" class="img-small" :src="tag.img" alt="img">
              <span v-else>{{ tag.emoji }}</span>
              <span>{{ tag.label }}</span>
            </a>
          </h3>
        </div>
        <div
          v-if="post.popup && hoveredTagIndex === index"
          :class="['popup', post.popup.class, 'show']"
          @mouseenter="showPopup('content', index)"
          @mouseleave="hidePopup"
        >
          <div class="popup-header">
            <img :src="post.popup.img" alt="img">
            <button>Follow</button>
          </div>
          <h3>{{ post.popup.name }}</h3>
          <p>{{ post.popup.tag }}</p>
          <p class="desc">{{ post.popup.desc }}</p>
        </div>
        <div v-if="post.picContainer" :class="post.picContainer.class">
          <img :src="post.picContainer.src" alt="img">
        </div>
        <div class="icon-3">
          <div class="icon-1">
            <div class="heart-home">
              <i class="fa-solid fa-heart heart-red"></i>
              <span>{{ post.likes || 0 }}</span>
            </div>
            <div class="heart-home heart-reply">Reply</div>
          </div>
          <div class="icon-2">{{ post.time }}</div>
        </div>
      </div>
    </div>
  </div>
</template>