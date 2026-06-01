<script setup>
import { ref } from 'vue';
import "@/assets/join.css"
import { JoinData } from '@/data/JoinData.js';
import router from '@/router';
//==================================
//    input join
//==================================
const isAnnual = ref(false);
const selectedPayment = ref('card'); 
const email = ref('');
const cardName = ref('');
const selectedCountry = ref('Cambodia');
const agreeTerms = ref(false);
const toggleBilling = () => {
  isAnnual.value = !isAnnual.value;
};
</script>

<template >
  <div class="checkout">
    <div class="left">
      <router-link to="/">
      <a  class="brand">
        <img :src="JoinData.brand.img" alt="logo">
        <span>{{ JoinData.brand.name }}</span>
      </a>
      </router-link>
      <p class="sub-title">{{ JoinData.plan.subtitle }}</p>
      <div class="price-row">
        <h1>{{ isAnnual ? '$199.00' : JoinData.plan.price }}</h1>
        <span>per<br>{{ isAnnual ? 'year' : JoinData.plan.period }}</span>
      </div>
      <div class="summary-box">
        <div class="summary-top">
          <div>
            <h1>{{ JoinData.plan.name }}</h1>
            <p>{{ isAnnual ? 'Billed annually' : JoinData.plan.billing }}</p>
          </div>
          <strong>{{ isAnnual ? '$199.00' : JoinData.plan.price }}</strong>
        </div>
        <div class="toggle-row" @click="toggleBilling" style="cursor: pointer;">
          <div class="toggle-left">
            <div class="toggle" :class="{ active: isAnnual }"></div>
            <span class="save-badge">{{ JoinData.plan.annualsave }}</span>
            <span class="w-12">{{ JoinData.plan.annuallabel }}</span>
          </div>
          <span class="monthly-price">{{ JoinData.plan.annualprice }}</span>
        </div>
      </div>
      <div class="total">
        <div class="total-row">
          <span>Subtotal</span>
          <span>{{ isAnnual ? '$199.00' : JoinData.plan.subtotal }}</span>
        </div>
        <div class="total-row bold">
          <span>Total due today</span>
          <span>{{ isAnnual ? '$199.00' : JoinData.plan.total }}</span>
        </div>
      </div>
    </div>
    <div class="sha-dow"></div>
    <div class="right">
      <h2>Contact information</h2>
      <div class="field-group">
        <label>Email</label>
        <input class="inp-email" v-model="email" type="email" placeholder="email@example.com">
      </div>
      <div class="field-group">
        <span class="payment-label">Payment method</span>
        <div class="payment-box">
          <div 
            class="payment-option payment-line-top" 
            :class="{ active: selectedPayment === 'card' }"
            @click="selectedPayment = 'card'"
          >
            <div class="radio" :class="{ checked: selectedPayment === 'card' }"></div>
            <svg width="22" height="16" viewBox="0 0 22 16" fill="none">
              <rect width="22" height="16" rx="3" fill="#e5e7eb"/>
              <rect y="4" width="22" height="5" fill="#9ca3af"/>
            </svg>
            <span>Card</span>
          </div>
          <div v-if="selectedPayment === 'card'" class="card-inner">
            <span class="card-inner-label">Card information</span>
            <div class="card-number-wrap">
              <input class="inp-email" type="text" placeholder="1234 1234 1234">
              <div class="card-icons">
                <div 
                  v-for="icon in JoinData.cardicons" 
                  :key="icon" 
                  :class="['ci', icon.toLowerCase()]"
                >
                  {{ icon }}
                </div>
              </div>
            </div>
            <div class="card-row">
              <input class="inp-email" type="text" placeholder="MM / YY">
              <input class="inp-email" checked="inp-email" type="text" placeholder="CVC">
            </div>
            <span class="card-inner-label">Cardholder name</span>
            <input class="inp-email" v-model="cardName" type="text" placeholder="Full name on card">
            <span class="card-inner-label">Country or region</span>
            <div class="select-wrap">
              <select class="select-country" v-model="selectedCountry">
                <option v-for="c in JoinData.countries" :key="c" :value="c">
                  {{ c }}
                </option>
              </select>
            </div>
          </div>
          <div 
            class="payment-option payment-option-bottom"
            :class="{ active: selectedPayment === 'googlepay' }"
            @click="selectedPayment = 'googlepay'"
          >
            <div class="radio" :class="{ checked: selectedPayment === 'googlepay' }"></div>
            <img src="@/assets/images/googlepay.svg" alt="gpay" width="40">
            <span>Google Pay</span>
          </div>
        </div>
      </div>
      <div class="save-box">
        <input class="inp-email" type="checkbox" id="saveInfo">
        <div>
          <label for="saveInfo" class="save-information">Save my information for faster checkout</label>
          <p>Pay securely at WIP and everywhere <u>Link</u> is accepted.</p>
        </div>
      </div>
      <div class="agree-row">
        <input class="inp-email" v-model="agreeTerms" type="checkbox" id="agree">
        <label for="agree">I agree to WIP's <a :href="JoinData.footer.terms">Terms of Service</a>.</label>
      </div>
      <button class="subscribe-btn" :disabled="!agreeTerms">Subscribe</button>
      <p class="note">
        By subscribing, you authorize WIP to charge you according to<br>
        the terms until you cancel.
      </p>
      <div class="footer-links">
        <span>Powered by <span class="stripe-logo">stripe</span></span>
        <span class="sep">|</span>
        <a :href="JoinData.footer.terms">Terms</a>
        <a :href="JoinData.footer.privacy">Privacy</a>
      </div>
    </div>
  </div>
</template>


