import { createRouter, createWebHistory } from 'vue-router';

// Main pages
import Home from '../views/Home.vue';

// About subpages
import AboutSchool from '../views/about/AboutSchool.vue';
import SchoolHymn from '../views/about/SchoolHymn.vue';
import Mission from '../views/about/Mission.vue';
import Vision from '../views/about/Vision.vue';

// Programs subpages
import Elementary from '../views/programs/Elementary.vue';
import JuniorHigh from '../views/programs/JuniorHigh.vue';
import SeniorHigh from '../views/programs/SeniorHigh.vue';
import Undergraduate from '../views/programs/Undergraduate.vue';

// News subpages
import Blogs from '../views/news/Blogs.vue';
import Events from '../views/news/EventsNews.vue';
import Sports from '../views/news/SportsNews.vue';

const routes = [
  { path: '/', name: 'Home', component: Home },
  { path: '/about-school', name: 'AboutSchool', component: AboutSchool },
  { path: '/school-hymn', name: 'SchoolHymn', component: SchoolHymn },
  { path: '/mission', name: 'Mission', component: Mission },
  { path: '/vision', name: 'Vision', component: Vision },
  { path: '/elementary', name: 'Elementary', component: Elementary },
  { path: '/junior-high', name: 'JuniorHigh', component: JuniorHigh },
  { path: '/senior-high', name: 'SeniorHigh', component: SeniorHigh },
  { path: '/undergraduate', name: 'Undergraduate', component: Undergraduate },

  // 📰 News routes
  { path: '/blogs', name: 'Blogs', component: Blogs },
  { path: '/events', name: 'Events', component: Events },
  { path: '/sports', name: 'Sports', component: Sports }
];

const router = createRouter({
  history: createWebHistory(),
  routes,

  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) {
      return savedPosition;
    }
    return { top: 0, left: 0, behavior: 'smooth' };
  }
});

export default router;
