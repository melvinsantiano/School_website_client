<template>
  <div class="main-content">
    <section class="home-image">
      <img src="@/assets/images/logo.png" alt="Holy Cross College Campus" />
    </section>

    <section class="home-header">
      <h1>Welcome to Holy Cross College</h1>
      <p class="motto">Hail to the Cross, Our only hope!</p>
      <p class="mission">Forming minds. Nourishing souls. Serving with compassion.</p>
    </section>

    <section class="home-intro">
      <p>
        At Holy Cross College, we believe in nurturing both intellect and spirit. 
        Our programs are designed to empower students with academic excellence, 
        moral integrity, and a deep sense of service.
      </p>
    </section>

<section class="mass-section">
  <div class="mass-image">
    <img src="@/assets/images/mass.png" alt="Holy Mass at CHCCi" />
    <div class="image-overlay"></div>
  </div>
  <div class="mass-schedule">
    <div class="mass-schedule-content">
      <h2>📅 Weekly Mass Schedule</h2>
      <ul>
        <li><strong>Monday</strong> — 7:00 AM @ CHCCi Court</li>
        <li><strong>Wednesday</strong> — 12:00 PM @ CHCCi Montessori Second Floor</li>
        <li><strong>Friday</strong> — 7:00 AM @ CHCCi Court</li>
        <li><strong>Sunday</strong> — 9:00 AM @ CHCCi Montessori Second Floor</li>
      </ul>
      <p class="note">*Mass times may vary during holidays and feast days.</p>
    </div>
  </div>
</section>

<section class="latest-news">
  <div class="latest-news-content">
    <h2>📰 Latest News Highlights</h2>

    <div class="news-row">
      <div class="news-block">
        <img v-if="latestBlog.image" :src="latestBlog.image" alt="Blog image" class="news-thumb" />
        <h3>{{ latestBlog.title }}</h3>
        <button @click="$router.push('/blogs')">See more</button>
      </div>

      <div class="news-block">
        <img v-if="latestEvent.image" :src="latestEvent.image" alt="Event image" class="news-thumb" />
        <h3>{{ latestEvent.title }}</h3>
        <button @click="$router.push('/events')">See more</button>
      </div>

      <div class="news-block">
        <img v-if="latestSports.image" :src="latestSports.image" alt="Sports image" class="news-thumb" />
        <h3>{{ latestSports.title }}</h3>
        <button @click="$router.push('/sports')">See more</button>
      </div>
    </div>
  </div>
</section>



  </div>

  <!-- Bottom wave that fades on scroll -->
  <div class="bottom-wave" :class="{ hidden: !atTop }"></div>
</template>
<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import massImage from '@/assets/images/mass.png'

const atTop = ref(true)

const handleScroll = () => {
  atTop.value = window.scrollY < 50
}

onMounted(() => {
  window.addEventListener('scroll', handleScroll)
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
})

const latestBlog = ref({})
const latestEvent = ref({})
const latestSports = ref({})

onMounted(async () => {
  const [blogRes, eventRes, sportsRes] = await Promise.all([
    fetch('http://localhost:5000/api/news/blogs'),
    fetch('http://localhost:5000/api/news/events'),
    fetch('http://localhost:5000/api/news/sports')
  ])

  const blogPosts = await blogRes.json()
  const eventPosts = await eventRes.json()
  const sportsPosts = await sportsRes.json()

  latestBlog.value = blogPosts.at(-1) || {}
  latestEvent.value = eventPosts.at(-1) || {}
  latestSports.value = sportsPosts.at(-1) || {}
})
</script>


<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@500;700&family=Open+Sans:wght@400;600&display=swap');

.main-content {
  position: relative;
  min-height: 100vh;
  padding-bottom: 40px;
  font-family: 'Open Sans', sans-serif;
  background-color: #f0f8ff;
  overflow: hidden;
}

/* === Top wave: deep blue === */
.main-content::before {
  content: "";
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 180px;
  background: #003399;
  clip-path: polygon(0 0, 100% 0, 100% 70%, 75% 80%, 50% 70%, 25% 80%, 0 70%);
  z-index: 0;
  opacity: 0.3;
}

/* === Top wave overlay: lighter blue === */
.main-content::after {
  content: "";
  position: absolute;
  top: 60px;
  left: 0;
  width: 100%;
  height: 180px;
  background: #66aaff;
  clip-path: polygon(0 0, 100% 0, 100% 75%, 80% 85%, 60% 75%, 40% 85%, 20% 75%, 0 80%);
  z-index: 0;
  opacity: 0.4;
}

/* === Content stays above waves === */
.main-content > * {
  position: relative;
  z-index: 1;
}

/* === Image stays untouched === */
.home-image {
  margin-top: 50px;
  display: flex;
  justify-content: center;
}

.home-image img {
  width: 100%;
  height: auto;
  max-height: 220px;
  object-fit: contain;
  display: block;
  margin-top: 40px;
}

/* === Header Text === */
.home-header {
  text-align: center;
  padding: 30px 20px 20px;
  color: #003366;
}

.home-header h1 {
  font-family: 'Playfair Display', serif;
  font-size: 3rem;
  font-weight: 700;
  margin-bottom: 16px;
  letter-spacing: 0.8px;
  color: #002b5c;
}

.home-header .motto {
  font-size: 1.5rem;
  font-style: italic;
  font-weight: 500;
  margin-bottom: 12px;
  color: #004080;
}

.home-header .mission {
  font-size: 1.2rem;
  font-weight: 600;
  color: #0055aa;
}

/* === Intro Text === */
.home-intro {
  padding: 30px 20px;
  text-align: center;
  font-size: 1.15rem;
  line-height: 1.8;
  font-weight: 400;
  color: #003366;
  max-width: 900px;
  margin: 0 auto;
}

/* === Mass Schedule Section === */
.mass-section {
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 400px;
  background-color: #ffffff;
  overflow: hidden;
  margin-top: 170px; /* 👈 Add this line */
}


/* Left: fading image */
.mass-image {
  flex: 1 1 50%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
}

.mass-image img {
  width: 100%;
  height: auto;
  object-fit: cover;
  mask-image: linear-gradient(to right, black 60%, transparent 100%);
  -webkit-mask-image: linear-gradient(to right, black 60%, transparent 100%);
}



/* Right: centered schedule */
.mass-schedule {
  flex: 1 1 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 40px 30px;
  background-color: #ffffff;
  color: #003366;
  font-family: 'Open Sans', sans-serif;
}

.mass-schedule-content {
  max-width: 400px;
  text-align: left;
}

.mass-schedule h2 {
  font-family: 'Playfair Display', serif;
  font-size: 2rem;
  margin-bottom: 20px;
  color: #002b5c;
}

.mass-schedule ul {
  list-style: none;
  padding: 0;
  font-size: 1.1rem;
  line-height: 1.8;
  color: #004080;
}

.mass-schedule li {
  margin-bottom: 10px;
}

.mass-schedule .note {
  margin-top: 20px;
  font-size: 0.95rem;
  font-style: italic;
  color: #0055aa;
}


/* === Bottom wave: scroll-aware === */
.bottom-wave {
  position: fixed;
  bottom: 0;
  left: 0;
  width: 100%;
  height: 160px;
  background: #003399;
  clip-path: polygon(0 30%, 20% 40%, 40% 30%, 60% 40%, 80% 30%, 100% 40%, 100% 100%, 0 100%);
  opacity: 0.3;
  transition: opacity 0.4s ease;
  z-index: 10;
}

.bottom-wave.hidden {
  opacity: 0;
  pointer-events: none;
}


.latest-news {
  padding: 170px 30px 40px;
  background-color: #ffffff;
  color: #003366;
  font-family: 'Open Sans', sans-serif;
  text-align: center;
}

.latest-news-content {
  max-width: 1000px;
  margin: 0 auto;
}

.latest-news h2 {
  font-family: 'Playfair Display', serif;
  font-size: 2rem;
  margin-bottom: 40px;
  color: #002b5c;
}

.news-row {
  display: flex;
  justify-content: center;
  gap: 40px;
  flex-wrap: wrap;
}

.news-block {
  width: 305px;
  text-align: center;
}

.news-thumb {
  width: 100%;
  height: 360px;
  object-fit: cover;
  border-radius: 10px;
  box-shadow: 0 4px 12px rgba(0,0,0,0.1);
  margin-bottom: 12px;
}

.news-block h3 {
  font-size: 1.2rem;
  color: #004080;
  margin-bottom: 10px;
}

.news-block button {
  background-color: #004080;
  color: white;
  border: none;
  padding: 8px 16px;
  font-size: 1rem;
  border-radius: 6px;
  cursor: pointer;
  transition: background-color 0.3s ease;
}

.news-block button:hover {
  background-color: #002b5c;
}

</style>

