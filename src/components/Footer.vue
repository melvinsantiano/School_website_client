<template>
  <footer 
    class="site-footer" 
    :class="{ 'is-visible': isVisible }" 
  >
    <div class="footer-overlay"></div>
    <div class="footer-content centered-footer">
      <div 
        class="footer-logo" 
        @click="$emit('scrollToTop')" 
        style="cursor: pointer;" 
        aria-label="Back to top"
      >
        <img src="@/assets/images/icons/arrow-logo.png" alt="CHCCi Logo" />
      </div>


      <h2 class="footer-title">CONCEPCION HOLY CROSS COLLEGE, INC.</h2>
      <p class="footer-tagline">Hail, O Cross, our only hope!</p>

      <hr class="footer-divider" />

      <p class="footer-connect">Connect with us</p>

      <div class="social-icons grouped-icons">
        <a
          href="https://www.facebook.com/ConcepcionHolyCrossCollege"
          target="_blank"
          rel="noopener"
          aria-label="Visit CHCCi on Facebook"
        >
          <img src="@/assets/images/icons/facebook.png" alt="Facebook Icon" class="social-img" />
        </a>
        
        <a
          href="https://www.instagram.com/your-instagram-handle"
          target="_blank"
          rel="noopener"
          aria-label="Visit CHCCi on Instagram"
        >
          <img src="@/assets/images/icons/insta.png" alt="Instagram Icon" class="social-img" />
        </a>

        <a
          href="https://github.com/your-github-profile"
          target="_blank"
          rel="noopener"
          aria-label="Visit CHCCi on GitHub"
        >
          <img src="@/assets/images/icons/github.png" alt="GitHub Icon" class="social-img" />
        </a>
      </div>
      <hr class="footer-divider" />

      <div class="footer-bottom">
        <p>©Copyright 2025 Concepcion Holy Cross College, Inc.</p>
        <p>All Rights Reserved | Made by Melvin Santiano Only</p>
      </div>
    </div>
  </footer>
</template>

<script setup>
import { defineProps, defineEmits } from 'vue';

const props = defineProps({
  isVisible: {
    type: Boolean,
    default: false
  }
});

const emit = defineEmits(['scrollToTop']);
</script>

<style src="@/assets/css/layout.css"></style>