<script setup>
import { PopupData } from '@/data/PopupData.js';

//==================================
//    emit click event
//==================================
const emit = defineEmits(['close']);
const closePopup = () => emit('close');
</script>

<template>
  <Transition>
    <div class="overlay" @click.self="closePopup">
      <div class="loadpopup">
        <button class="close-btn" @click="closePopup">✕</button>
        <div class="load-logo">
          <div class="logo-icon">{{ PopupData.logo }}</div>
          <span>{{ PopupData.brand }}</span>
        </div>
        <h1>{{ PopupData.title }}</h1>
        <p class="subtitle">{{ PopupData.subtitle }}</p>
        <div class="popup-button">
          <button class="btn-join">Join now</button>
          <button class="btn-login">Log in</button>
        </div>
        <p class="profilemember">Join {{ PopupData.memberCount }} makers</p>
        <div class="profilejoin">
          <div
            v-for="(avatar_profile, index) in PopupData.avatars"
            :key="index"
            :class="['projoin', avatar_profile.class]"
          >
            {{ avatar_profile.initials }}
          </div>
        </div>
        <div class="type">
          <div v-for="(f, index) in PopupData.features" :key="index" class="type-card-pop">
            <div class="type-title">{{ f.icon }} {{ f.title }}</div>
            <div class="describetion">{{ f.desc }}</div>
          </div>
        </div>
      </div>
    </div>
  </Transition>
</template>