<script setup>
import { RightcontainerData } from '@/data/RightcontainerData.js';
</script>

<template>
  <div class="sidebar-right">
    <div class="search-container">
      <svg class="search-icon" viewBox="0 0 24 24" fill="none"
        stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <circle cx="11" cy="11" r="8"></circle>
        <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
      </svg>
      <input type="text" placeholder="Search" class="search-input">
    </div>
    <div class="card yellow">
      <h3>New to WIP?</h3>
      <p>We're a group of makers shipping together. We help each other stay accountable and reach our goals.</p>
      <button>Join now</button>
    </div>
    <div class="card card-border">
      <div class="project-card">
        <h2>New Projects</h2>
        <div v-for="(projects, index) in RightcontainerData.project" :key="index" class="project-item-home">
          <div :class="['icon-box', projects.iconclass || projects.iconClass]">
            <span class="initials">
              <img :src="projects.img" alt="img">
            </span>
          </div>
          <div class="project-info">
            <h3>{{ projects.name }}</h3>
            <p>{{ projects.desc }}</p>
          </div>
        </div>
        <button class="show-more">Show more</button>
      </div>
    </div>
    <div class="card card-border">
      <div class="streaks-card-home">
        <h2>Streaks</h2>
        <div v-for="(str, index) in RightcontainerData.streak" :key="index" class="streak-row">
          <div class="user-info-right">
            <img :src="str.img" alt="img" class="pro-img">
            <span class="name">{{ str.name }}</span>
            <span v-if="str.pro" class="badge pro">PRO</span>
          </div>
          <div class="score-pill">{{ str.score }}</div>
        </div>
      </div>
    </div>
  </div>
</template>

