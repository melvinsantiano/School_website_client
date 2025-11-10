<script setup>
import { ref, onMounted, onUnmounted } from 'vue';
import Header from './components/Header.vue';
import Footer from './components/Footer.vue';

// Reactive state to control footer visibility
const isFooterVisible = ref(false);

// Function to handle the scroll event
const handleScroll = () => {
  const scrollPosition = window.scrollY + window.innerHeight;
  const pageHeight = document.documentElement.scrollHeight;
  
  // Define a threshold (e.g., show the footer when 100px from the bottom)
  const threshold = pageHeight - 100;

  if (scrollPosition >= threshold) {
    isFooterVisible.value = true;
  } else {
    // Optional: Hide the footer if the user scrolls far back up
    // isFooterVisible.value = false;
  }
};

// Lifecycle hooks
onMounted(() => {
  window.addEventListener('scroll', handleScroll);
  // Also check immediately in case the page is very short
  handleScroll(); 
});

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll);
});

// Since the footer arrow still needs to scroll to top:
function scrollToTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' });
}
</script>

<template>
  <div class="page-wrapper">
    <Header />
    <main class="main-content">
      <router-view />
    </main>
  </div>
  
  <Footer 
    :isVisible="isFooterVisible" 
    @scroll-to-top="scrollToTop" 
  />
</template>

<style>
/* Global layout styles */
html, body {
  height: 100%;
  margin: 0;
  font-family: 'Segoe UI', sans-serif;
  background-color: #f9f9f9;
}

/* Ensure the wrapper sits above the fixed footer and creates scroll space */
.page-wrapper {
  position: relative;
  z-index: 2; /* Ensures content scrolls over the fixed footer */
  padding-bottom: 840px; /* IMPORTANT: Matches .site-footer height */
  
  /* Existing styles */
  display: flex;
  flex-direction: column;
  min-height: 100vh;
}

.main-content {
  flex: 1;
}
</style>