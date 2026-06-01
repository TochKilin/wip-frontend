<script setup>
import { UpgradeprofileData } from '@/data/UpgradeprofileData.js';

</script>

<template>
  <div class="sidebar-right">
    <div class="card-profile-upgrade">
      <h2 class="card-title">{{ UpgradeprofileData.title }}</h2>
      <div class="pro-members-card">
        <div class="profile-grid">
          <template v-for="(memb, index) in UpgradeprofileData.members" :key="index">
            <img 
              v-if="memb.type === 'img'" 
              :src="memb.src" 
              alt="member" 
              class="member-prfile"
            >
            <div 
              v-else-if="memb.type === 'initial'" 
              :class="['initial-text', memb.color]"
            >
              {{ memb.text }}
            </div>
          </template>
        </div>
      </div>
    </div>
  </div>
</template>

