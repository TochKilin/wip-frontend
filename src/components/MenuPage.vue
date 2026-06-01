<script setup>
import { useRoute } from 'vue-router';
import { MenuData } from "@/data/MenuData.js";

import homeDefault from "@/assets/images/home.svg";
import homeFilled  from "@/assets/images/home-filled.svg";

const route = useRoute();

const filledMap = {
  [homeDefault]: homeFilled,
};

//==================================
//    active svg nav
//==================================
const isActive = (item) => {
  if (item.href === '#') return false;
  if (item.href === '/') return route.path === '/';
  return route.path.startsWith(item.href);
};

const getIcon = (item) => {
  return isActive(item) && filledMap[item.img] ? filledMap[item.img] : item.img;
};
</script>

<template>
  <div class="sidebar-left">
    <router-link to="/" class="logo">
      <img :src="MenuData.logo.img" alt="logo">
    </router-link>
    <ul>
      <li v-if="MenuData?.nav?.[0]">
        <router-link to="/" :class="{ active: isActive(MenuData.nav[0]) }">
          <img :src="getIcon(MenuData.nav[0])" :alt="MenuData.nav[0].alt">
        </router-link>
      </li>
      <li v-if="MenuData?.nav?.[1]">
        <router-link to="/notification" :class="{ active: isActive(MenuData.nav[1]) }">
          <img :src="getIcon(MenuData.nav[1])" :alt="MenuData.nav[1].alt">
        </router-link>
      </li>
      <li v-if="MenuData?.nav?.[2]">
        <router-link to="/notification" :class="{ active: isActive(MenuData.nav[2]) }">
          <img :src="getIcon(MenuData.nav[2])" :alt="MenuData.nav[2].alt">
        </router-link>
      </li>
      <li v-if="MenuData?.nav?.[3]">
        <router-link to="/news" :class="{ active: isActive(MenuData.nav[3]) }">
          <img :src="getIcon(MenuData.nav[3])" :alt="MenuData.nav[3].alt">
        </router-link>
      </li>
      <li v-if="MenuData?.nav?.[4]">
        <router-link to="/upgrade" :class="{ active: isActive(MenuData.nav[4]) }">
          <img :src="getIcon(MenuData.nav[4])" :alt="MenuData.nav[4].alt">
        </router-link>
      </li>
      <li v-if="MenuData?.nav?.[5]">
        <router-link to="/notification" :class="{ active: isActive(MenuData.nav[5]) }">
          <img :src="getIcon(MenuData.nav[5])" :alt="MenuData.nav[5].alt">
        </router-link>
      </li>
      <li v-if="MenuData?.nav?.[6]">
        <router-link to="/search" :class="{ active: isActive(MenuData.nav[6]) }">
          <img :src="getIcon(MenuData.nav[6])" :alt="MenuData.nav[6].alt">
        </router-link>
      </li>
      <li v-if="MenuData?.nav?.[7]">
        <router-link to="/more" :class="{ active: isActive(MenuData.nav[7]) }">
          <img :src="getIcon(MenuData.nav[7])" :alt="MenuData.nav[7].alt">
        </router-link>
      </li>
    </ul>
    <router-link to="/join" class="join">
      <h1>{{ MenuData.join.label }}</h1>
    </router-link>
    <router-link to="/notification" class="key">
      <img :src="MenuData.key.img" alt="key">
    </router-link>
  </div>
  <nav class="mobile-bottom-nav">
    <router-link
      v-for="(item, index) in MenuData.mobile_nav"
      :key="'mobile-' + index"
      :to="item.href"
      class="nav-item"
      :class="{ active: isActive(item) }"
    >
      <img :src="getIcon(item)" :alt="item.alt">
    </router-link>
  </nav>
</template>