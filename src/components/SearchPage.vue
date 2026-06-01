<script setup>
import { ref, computed } from 'vue';
import { SearchData, ProjectData, PostsubData } from '@/data/SearchData.js';
 
//==================================
//   tab search page
//==================================
const tabs = [
  { label: "Todos",   id: "todos" },
  { label: "Project", id: "projects" },
  { label: "Users",   id: "users" },
  { label: "Post",    id: "posts" }
];
const currentView = ref('todos'); 
const activeTabIndex = computed(() => {
  return tabs.findIndex(tab => tab.id === currentView.value) + 1;
});

//==================================
//    search by id
//==================================
const postFilter = ref('all');
const hoveredId = ref(null);
let timer = null;
const startHover = (id) => { 
  clearTimeout(timer); 
  hoveredId.value = id; 
};
const endHover = () => { 
  timer = setTimeout(() => { 
    hoveredId.value = null; 
  }, 200); 
};
</script>
 
<template>
  <div class="feed">
    <div class="post-search bd-b-none h-hover">
      <div class="search-wrapper-search">
        <input class="search-input-search" type="text" placeholder="What are you looking for?">
        <button class="search-btn-search">Search</button>
      </div>
    </div>
    <div class="post-search active bd-none h-hover" :data-active="activeTabIndex">
      <nav class="tab-container">
        <a 
          v-for="tab in tabs" 
          :key="tab.id"
          href="#" 
          class="tab-search"
          :class="{ active: currentView === tab.id }"
          @click.prevent="currentView = tab.id"
        >
          {{ tab.label }}
        </a>
      </nav>
    </div>
    <div v-if="currentView === 'todos'">
      <div v-for="(post, index) in SearchData.post" :key="'todo-'+index" class="post-search">
        <div class="profile-wrapper">
          <img 
            :src="post.profile" 
            class="profile" 
            :class="{ profile_hover: post.profilehover }"
            @mouseenter="post.profilehover && startHover('todo-'+index)" 
            @mouseleave="endHover"
          >
          <div 
            v-if="post.profilehover && hoveredId === 'todo-'+index" 
            class="popup_profile show" 
            @mouseenter="startHover('todo-'+index)" 
            @mouseleave="endHover"
          >
            <div class="popup-header">
              <img :src="post.popupprofile.img">
              <button>Follow</button>
            </div>
            <h1>{{ post.popupprofile.name }}</h1>
            <a class="tag">{{ post.popupprofile.tag }}</a>
            <p class="desc">{{ post.popupprofile.desc }}</p>
            <div class="logo-bottom-hover">
              <img v-for="(logo, li) in post.popupprofile.logos" :key="li" :src="logo">
            </div>
          </div>
        </div>
        <div class="post-text">
          <div class="header-row-menu-3">
            <div class="user-info">
              <h2>{{ post.name }} <span v-if="post.pro" class="pro">pro</span></h2>
              <p>@{{ post.handle }}</p>
            </div>
            <img src="@/assets/images/g7.svg" class="menu-3">
          </div>
          <h3 v-for="(line, li) in post.lines" :key="li" class="morning">
            {{ line.text }}
            <a href="" v-for="(tag, ti) in line.tags" :key="ti" class="tag">
                <img v-if="tag.img" :src="tag.img" class="img-small">
              <span v-else>{{ tag.emoji }}</span>
              {{ tag.label }}
            </a>
          </h3>
          <div v-if="post.piccontainer" :class="post.piccontainer.class">
            <img :src="post.piccontainer.src">
          </div>
          <div class="icon-3">
            <div class="icon-1">
              <div class="heart"><i class="fa-solid fa-heart heart-red"></i> <span>{{ post.likes }}</span></div>
              <div class="heart heart-reply">Reply</div>
            </div>
            <div class="icon-2">{{ post.time }}</div>
          </div>
        </div>
      </div>
    </div>
    <div v-if="currentView === 'projects'" class="post-search" style="padding: 0;">
      <div class="project-list">
        <div v-for="(p, index) in ProjectData.projects" :key="'proj-'+index" :class="['project-item', p.bg]">
          <div class="project-left">
            <div class="project-title">{{ p.title }}</div>
            <div class="project-desc">{{ p.desc }}</div>
            <hr>
            <div class="project-name">
              <div :class="['name-profile', p.profileClass]">{{ p.initials }}</div>
              {{ p.handle }}
            </div>
          </div>
          <div :class="['project-icon', { text: p.icon.type === 'text' }, p.icon.class]">
            <img v-if="p.icon.type === 'img'" :src="p.icon.src">
            <template v-else>{{ p.icon.value }}</template>
          </div>
        </div>
      </div>
    </div>
    <div v-if="currentView === 'posts'">
      <div class="post-search bd-none" style="padding-bottom: 0;display: none;">
        <nav class="tab-container">
          <a href="#" class="tab" :class="{active: postFilter=== 'all'}" @click.prevent="postFilter = 'all'">All</a>
          <a href="#" class="tab" :class="{active: postFilter=== 'popular'}" @click.prevent="postFilter = 'popular'">Popular</a>
          <a href="#" class="tab" :class="{active: postFilter === 'unanswered'}" @click.prevent="postFilter = 'unanswered'">Unanswered</a>
        </nav>
      </div>
      <template v-for="(post, index) in PostsubData.posts" :key="'sub-'+index">
        <div v-if="postFilter === 'all' || post.category.split(' ').includes(postFilter)" class="post">
          <div class="header-row">
            <div class="profile-container" style="position: relative;">
              <img 
                :src="post.profile" 
                class="profile profile_hover" 
                @mouseenter="startHover('sub-'+index)" 
                @mouseleave="endHover"
              >
              <div 
                v-if="hoveredId === 'sub-'+index" 
                class="popup_profile show" 
                style="top: 40px; left: 0;"
                @mouseenter="startHover('sub-'+index)" 
                @mouseleave="endHover"
              >
                <div v-for="(p, pi) in post.popupProfiles" :key="pi" class="popup-item-wrapper">
                  <div class="popup-header">
                    <img :src="p.img">
                    <button>Follow</button>
                  </div>
                  <h3>{{ p.name }}</h3>
                  <p class="tag">{{ p.tag }}</p>
                  <p class="desc">{{ p.desc }}</p>
                </div>
              </div>
            </div>
            <div class="user-info">
              <h2>{{ post.name }} <span v-if="post.pro" class="pro">pro</span></h2>
              <p>@{{ post.handle }}</p>
            </div>
          </div>
          <div class="post-text">
            <h3 class="morning">
              <span :class="post.badge === 'red' ? 'milestone-badge-red' : 'milestone-badge'">Milestone</span>
              {{ post.title }}
            </h3>
            <p class="text-read">{{ post.text }}</p>
            <div v-if="post.popup" class="popup">
              <div class="popup-header">
                <img :src="post.popup.img">
                <button>Follow</button>
              </div>
              <h3>{{ post.popup.name }}</h3>
              <p class="tag">{{ post.popup.tag }}</p>
              <p class="desc">{{ post.popup.desc }}</p>
            </div>
            <div class="icon-3">
              <div class="icon-1">
                <div class="heart heart-reply-hover"><span>Read Post</span></div>
                <div v-if="post.replyCount" class="heart-reply">
                  <img v-for="(r, ri) in post.replies" :key="ri" :src="r.img">
                  <span>{{ post.replyCount }}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </template>
    </div>
    <div v-if="currentView === 'users'"  >
      <div class="post-search user-post">
      </div>
    </div>
  </div>
</template>