<template>
  <header class="site-header" :class="{ 'header-hidden': isHeaderHidden, 'header-visible': !isHeaderHidden }">
    <div class="header-container">
      <router-link to="/">
        <img src="@/assets/images/logo.png" alt="CHCCi Logo" class="logo" />
      </router-link>

      <nav class="nav-menu">
        <ul>
          <li class="dropdown">
            <div class="dropdown-trigger">About <span class="caret">▼</span></div>
            <ul class="dropdown-menu">
              <li><router-link to="/about-school">About the School</router-link></li>
              <li><router-link to="/school-hymn">School Hymn</router-link></li>
              <li><router-link to="/mission">Mission</router-link></li>
              <li><router-link to="/vision">Vision</router-link></li>
            </ul>
          </li>

          <li class="dropdown">
            <div class="dropdown-trigger">Programs <span class="caret">▼</span></div>
            <ul class="dropdown-menu">
              <li><router-link to="/elementary">Elementary</router-link></li>
              <li><router-link to="/junior-high">Junior High School</router-link></li>
              <li><router-link to="/senior-high">Senior High School</router-link></li>
              <li><router-link to="/undergraduate">College Program</router-link></li>
            </ul>
          </li>

          <li class="dropdown">
            <div class="dropdown-trigger">Admissions <span class="caret">▼</span></div>
            <ul class="dropdown-menu">
              <li><span>Soon</span></li>
            </ul>
          </li>

          <li class="dropdown">
            <div class="dropdown-trigger">News <span class="caret">▼</span></div>
            <ul class="dropdown-menu">
              <li><router-link to="/events">Events News</router-link></li>
              <li><router-link to="/sports">Sports News</router-link></li>
              <li><router-link to="/blogs">Blogs</router-link></li>
            </ul>
          </li>
        </ul>
      </nav>
    </div>
  </header>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue';

const isHeaderHidden = ref(false);
let lastScrollY = 0;
const scrollThreshold = 70; // Header height or minimum scroll distance to trigger hide/show

const handleScroll = () => {
    const currentScrollY = window.scrollY;

    // 1. Check if the user is scrolling down
    if (currentScrollY > lastScrollY && currentScrollY > scrollThreshold) {
        // Scrolling down past the threshold, hide the header
        isHeaderHidden.value = true;
    } 
    // 2. Check if the user is scrolling up 
    else if (currentScrollY < lastScrollY) {
        // Scrolling up, always show the header
        isHeaderHidden.value = false;
    }
    
    // Update the last scroll position
    lastScrollY = currentScrollY;
};

onMounted(() => {
    window.addEventListener('scroll', handleScroll);
});

onUnmounted(() => {
    window.removeEventListener('scroll', handleScroll);
});
</script>

<style src="@/assets/css/layout.css"></style>