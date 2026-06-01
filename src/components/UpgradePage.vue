<script setup>
import { UpgradeData } from '@/data/UpgradeData.js';

</script>

<template>
  <div class="feed">
    <div class="pro-section">
      <h1 class="main-title">{{ UpgradeData.title }}</h1>
      <div class="pro-container">
        <div class="feature-grid">
          <div 
            v-for="(f, index) in UpgradeData.features" 
            :key="index" 
            class="feature-card"
          >
            <div class="feature-info">
              <h2>{{ f.emoji }} {{ f.title }}</h2>
              <p>{{ f.desc }}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>



