<template>
  <div class="page-bg">
    <div class="news-list">
      <h2 class="section-title">🏅 Sports News</h2>
      <div class="news-grid">
        <div v-for="post in posts" :key="post._id" class="news-card">
          <h3 class="news-title">{{ post.title }}</h3>
          <div class="news-meta">
            <span class="news-category">Sports</span>
            <span class="news-date">{{ formatDate(post.createdAt) }}</span>
          </div>
          <img v-if="post.image" :src="post.image" alt="Sports image" class="news-image" />
          <p class="news-content">{{ post.content }}</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  data() {
    return { posts: [] };
  },
  async mounted() {
    const res = await fetch('http://localhost:5000/api/news/sports');
    this.posts = await res.json();
  },
  methods: {
    formatDate(date) {
      return new Date(date).toLocaleDateString();
    }
  }
};
</script>

<style scoped>
@import '@/assets/css/news_style/news.css';
</style>
