<template>
  <section class="senior-high">
    <h1 class="section-title">Junior High School</h1>

    <div class="content-wrapper">
      <!-- Left: Grade List -->
      <div class="strand-list">
        <h2>Available Grades</h2>
        <ul>
          <li
            v-for="grade in grades"
            :key="grade.id"
            @click="selectGrade(grade)"
          >
            {{ grade.name }}
          </li>
        </ul>
      </div>

      <!-- Right: Image -->
      <div class="strand-image">
        <img src="@/assets/images/juniorhigh/junior.png" alt="Junior High Grades" />
      </div>
    </div>

    <!-- Modal: Grade Details -->
    <div
      v-if="selectedGrade"
      class="strand-modal"
      @click.self="selectedGrade = null"
    >
      <div class="modal-content">
        <h3>{{ selectedGrade.name }}</h3>
        <p>{{ selectedGrade.description }}</p>
        <div class="modal-buttons">
          <button class="close-btn" @click="selectedGrade = null">Close</button>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref } from 'vue'
import '@/assets/css/senior_style/senior.css'

const grades = [
  {
    id: 'g7',
    name: 'Grade 7',
    description: 'Grade 7 introduces deeper subjects in science, math, and humanities. Students begin to specialize and prepare for academic tracks.'
  },
  {
    id: 'g8',
    name: 'Grade 8',
    description: 'Grade 8 builds analytical skills, algebra, and lab-based science. Learners explore Filipino identity and global awareness.'
  },
  {
    id: 'g9',
    name: 'Grade 9',
    description: 'Grade 9 strengthens research, geometry, and civic engagement. Students prepare for senior high track selection.'
  },
  {
    id: 'g10',
    name: 'Grade 10',
    description: 'Grade 10 consolidates learning with advanced topics and leadership development. Learners reflect on readiness for specialization.'
  }
]

const selectedGrade = ref(null)

function selectGrade(grade) {
  selectedGrade.value = grade
}
</script>
