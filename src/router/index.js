import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '@/views/HomeView.vue'
import NotificationView from '@/views/NotificationView.vue'
import MoreView from '@/views/MoreView.vue'
import UpgradeView from '@/views/UpgradeView.vue'
import NewsView from '@/views/NewsView.vue'
import SearchView from '@/views/SearchView.vue'
import JoinPage from '@/components/JoinPage.vue'
// import { meta } from 'eslint-plugin-vue'

const routes = [
  {
    path: '/',
    name: 'home',
    component: HomeView
  },
  {
    path: '/notification',
    name: 'notification',
    component: NotificationView
  },
    {
    path: '/more',
    name: 'more',
    component: MoreView
  },
  {
    path: '/upgrade',
    name: 'upgrade',
    component: UpgradeView,
    meta: {bg: '#000'}
  },
    {
    path: '/news',
    name: 'news',
    component: NewsView,
  }
  ,
    {
    path: '/search',
    name: 'search',
    component: SearchView,
  },
      {
    path: '/join',
    name: 'join',
    component: JoinPage,
  }
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
  scrollBehavior() {
    return { top: 0 }
  }
})

export default router