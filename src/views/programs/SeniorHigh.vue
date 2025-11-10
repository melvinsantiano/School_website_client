<template>
  <section class="senior-high">
    <h1 class="section-title">Senior High School</h1>

    <div class="content-wrapper">
      <!-- Left: Strand List -->
      <div class="strand-list">
        <h2>Available Strands</h2>
        <ul>
          <li
            v-for="strand in strands"
            :key="strand.id"
            @click="selectStrand(strand)"
          >
            {{ strand.name }}
          </li>
        </ul>
      </div>

      <!-- Right: Image -->
      <div class="strand-image">
        <img src="@/assets/images/SeniorHigh/picpic.png" alt="Senior High Strands" />
      </div>
    </div>

    <!-- Modal: Strand Details -->
    <div
      v-if="selectedStrand"
      class="strand-modal"
      @click.self="selectedStrand = null"
    >
      <div class="modal-content">
        <h3>{{ selectedStrand.name }}</h3>
        <p>{{ selectedStrand.description }}</p>
        <div class="modal-buttons">
          <button class="close-btn" @click="selectedStrand = null">Close</button>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref } from 'vue'
import '@/assets/css/senior_style/senior.css'

const strands = [
  {
    id: 'abm',
    name: 'Accountancy and Business Management – ABM',
    description: 'The ABM strand equips students with foundational knowledge in business, finance, marketing, and entrepreneurship. Learners explore accounting principles, business ethics, and management strategies. Graduates are prepared for college courses in business administration, accountancy, economics, and marketing, and gain practical skills for launching their own ventures or joining corporate teams.'
  },
  {
    id: 'humss',
    name: 'Humanities and Social Science – HUMSS',
    description: 'HUMSS focuses on human behavior, society, and communication. Students engage with disciplines like psychology, sociology, political science, and literature. This strand develops critical thinking, empathy, and persuasive communication—ideal for careers in education, law, journalism, public service, and community development.'
  },
  {
    id: 'stem',
    name: 'Science, Technology, Engineering and Mathematics – STEM',
    description: 'STEM prepares students for technical and scientific fields through rigorous training in physics, chemistry, biology, and advanced mathematics. Learners develop analytical thinking, problem-solving, and research skills. Graduates are well-positioned for college programs in engineering, medicine, computer science, and other science-based professions.'
  }
]

const selectedStrand = ref(null)

function selectStrand(strand) {
  selectedStrand.value = strand
}
</script>
