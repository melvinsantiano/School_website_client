<template>
  <section class="elementary-section">
    <h1 class="section-title">Elementary</h1>
    <div class="elementary-wrapper">
      <!-- Left: Grade List -->
      <div class="grade-list">
        <ul>
          <li
            v-for="grade in grades"
            :key="grade.id"
            :class="{ active: grade.id === activeGrade.id }"
            @click="activeGrade = grade"
          >
            {{ grade.label }}
          </li>
        </ul>
      </div>

      <!-- Center: Grade Content -->
      <div class="grade-content">
        <div class="grade-display">
          <img :src="activeGrade.image" :alt="activeGrade.label" />
          <p>{{ activeGrade.description }}</p>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref } from 'vue'
import '@/assets/css/elementary_style/elementary.css'

const grades = [
  {
    id: 'g1',
    label: 'Grade 1',
    image: new URL('@/assets/images/elementary/grade1.png', import.meta.url).href,
    description: 'Grade 1 focuses on foundational literacy, numeracy, and values formation. Students begin reading, writing, and basic math while developing social and emotional skills.'
  },
  {
    id: 'g2',
    label: 'Grade 2',
    image: new URL('@/assets/images/elementary/grade2.png', import.meta.url).href,
    description: 'Grade 2 builds on reading fluency, sentence construction, and number operations. Learners explore community roles and basic science concepts.'
  },
  {
    id: 'g3',
    label: 'Grade 3',
    image: new URL('@/assets/images/elementary/grade3.png', import.meta.url).href,
    description: 'Grade 3 introduces paragraph writing, multiplication, and division. Students begin learning about ecosystems, Filipino culture, and civic responsibility.'
  },
  {
    id: 'g4',
    label: 'Grade 4',
    image: new URL('@/assets/images/elementary/grade4.png', import.meta.url).href,
    description: 'Grade 4 deepens comprehension, fractions, and geography. Learners explore Philippine history, environmental awareness, and basic research skills.'
  },
  {
    id: 'g5',
    label: 'Grade 5',
    image: new URL('@/assets/images/elementary/grade5.png', import.meta.url).href,
    description: 'Grade 5 strengthens critical thinking, decimals, and scientific inquiry. Students engage in collaborative projects and explore national identity.'
  },
  {
    id: 'g6',
    label: 'Grade 6',
    image: new URL('@/assets/images/elementary/grade6.png', import.meta.url).href,
    description: 'Grade 6 prepares students for high school with advanced reading, algebra basics, and leadership development. Learners reflect on values and readiness for transition.'
  }
]

const activeGrade = ref(grades[0])
</script>
