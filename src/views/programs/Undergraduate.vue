<template>
  <section class="undergraduate-page">
<div class="carousel">
  <button @click="prevCourse" class="arrow left" data-symbol="<"></button>

  <transition name="course-fade" mode="out-in">
    <div class="course-box" :key="currentCourse.shortcut">
      <img :src="currentCourse.image" :alt="currentCourse.shortcut" class="course-logo" />
      <div class="course-info">
        <h2>{{ currentCourse.name }}</h2>
        <p class="shortcut">({{ currentCourse.shortcut.toUpperCase() }})</p>
        <p class="description">{{ currentCourse.description }}</p>
      </div>
    </div>
  </transition>

  <button @click="nextCourse" class="arrow right" data-symbol=">"></button>
</div>

  </section>
</template>

<script setup>
import { ref, computed } from 'vue';

const courses = [
  {
    shortcut: 'bsed',
    name: 'Bachelor of Secondary Education',
    image: new URL('@/assets/images/undergraduate/bsed.png', import.meta.url).href,
    description: 'Specialize in English, Filipino, Math, or Social Science and master the art of teaching high school students. You’ll develop critical thinking, curriculum design, and classroom management skills to inspire the next generation.'
  },
  {
    shortcut: 'bscrim',
    name: 'Bachelor of Science in Criminology',
    image: new URL('@/assets/images/undergraduate/bscrim.png', import.meta.url).href,
    description: 'Explore the science of crime, justice, and rehabilitation. From forensic techniques to law enforcement ethics, this course prepares you to serve society with integrity and analytical precision.'
  },
  {
    shortcut: 'bsba',
    name: 'Bachelor of Science in Business Administration',
    image: new URL('@/assets/images/undergraduate/bsba.png', import.meta.url).href,
    description: 'Major in Financial Management and learn how to lead organizations through smart budgeting, investment planning, and strategic decision-making. Become the financial brain behind business success.'
  },
  {
    shortcut: 'bsn',
    name: 'Bachelor of Science in Nursing',
    image: new URL('@/assets/images/undergraduate/bsn.png', import.meta.url).href,
    description: 'Develop clinical expertise, compassionate care, and leadership in healthcare. This program prepares you to serve in hospitals, communities, and global health missions with skill and heart.'
  },
  {
    shortcut: 'bshm',
    name: 'Bachelor of Science in Hospitality Management',
    image: new URL('@/assets/images/undergraduate/bshm.png', import.meta.url).href,
    description: 'Learn the art of service, event planning, and hotel operations. This course opens doors to careers in tourism, culinary arts, and international hospitality — where every detail creates a memorable experience.'
  },
  {
    shortcut: 'bscs',
    name: 'Bachelor of Science in Computer Science',
    image: new URL('@/assets/images/undergraduate/bscs.png', import.meta.url).href,
    description: 'Bachelor of Science in Computer Science (BSCS) Build powerful software, design intelligent systems, and solve real-world problems through code. This program equips you with the tools to innovate in tech, from startups to global enterprises.'
  }
];

const currentIndex = ref(0);
const currentCourse = computed(() => courses[currentIndex.value]);

function nextCourse() {
  currentIndex.value = (currentIndex.value + 1) % courses.length;
}

function prevCourse() {
  currentIndex.value = (currentIndex.value - 1 + courses.length) % courses.length;
}
</script>

<style src="@/assets/css/programs_style/undergraduate.css"></style>
