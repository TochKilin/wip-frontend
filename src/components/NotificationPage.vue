<script setup>
import { NotificationData } from '@/data/NotificationData.js';


</script>

<template>
<div class="login-container">
<h2>{{ NotificationData.title }}</h2>
<div class="social-login">
    <button 
    v-for="(btn, index) in NotificationData.buttons" 
    :key="index"
    :class="['btn', btn.class]"
    @click="handleSocialLogin(btn.label)"
    >
    <img :src="btn.img" alt="icon"> {{ btn.label }}
    </button>
</div>
<div class="divider">{{ NotificationData.divider }}</div>
<form class="email-login" @submit.prevent="handleLogin">
    <input 
    v-for="(field, index) in NotificationData.form.fields" 
    :key="index"
    :type="field.type" 
    :placeholder="field.placeholder" 
    
    required
    >
    <button type="submit" class="btn btn-submit">
    {{ NotificationData.form.submit }}
    </button>
</form>
<a :href="NotificationData.forgotPassword.href" class="forgot-password">
    {{ NotificationData.forgotPassword.label }}
</a>
</div>
</template>
