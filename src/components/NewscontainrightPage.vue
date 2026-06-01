<script setup>
import { NewscontainrightData } from '@/data/NewscontainrightData.js';

//==================================
//    search news
//==================================
const handleSearch = (event) => {
  console.log("Searching for:", event.target.value);
};
</script>

<template>
  <div class="sidebar-right">
    <div class="search-container">
      <svg class="search-icon" viewBox="0 0 24 24" fill="none"
        stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <circle cx="11" cy="11" r="8"></circle>
        <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
      </svg>
      <input 
        type="text" 
        placeholder="Search" 
        class="search-input" 
        @input="handleSearch"
      >
    </div>
    <div class="card yellow">
      <h3>New to WIP?</h3>
      <p>We're a group of makers shipping together. We help each other stay accountable and reach our goals.</p>
      <button>Join now</button>
    </div>
    <div class="card yellow-1">
      <div class="project-card">
        <button>Join now</button>
      </div>
    </div>
    <div class="card">
      <div class="leaderboard-card">
        <h3>{{ NewscontainrightData.leaderboard.title }}</h3>
        <div 
          v-for="(item, index) in NewscontainrightData.leaderboard.items" 
          :key="index" 
          class="list-item"
        >
          <div 
            :class="['bar-wrapper', item.percentClass]"
            :style="item.percentStyle ? { '--percent': item.percentStyle } : {}"
          >
            <div class="user-content">
              <div v-if="item.initials" class="initials-pr">
                {{ item.initials }}
              </div>
              <img 
                v-else 
                :src="item.img" 
                alt="img" 
                class="proifle-score-img"
              >
              <span class="user-name">{{ item.name }}</span>
            </div>
          </div>
          <div class="score-box">
            <span class="score-text">{{ item.score }}</span> 👏
          </div>
        </div>
      </div>
    </div>
    <div class="card">
      <h3>{{ NewscontainrightData.topics.title }}</h3>
      <div class="tag-container">
        <a 
          v-for="(tag, index) in NewscontainrightData.topics.tags" 
          :key="index" 
          href="#" 
          class="tag-item"
        >
          {{ tag.emoji }} {{ tag.label }}
        </a>
      </div>
    </div>
  </div>
</template>
