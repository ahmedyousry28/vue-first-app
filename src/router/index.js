import { createRouter, createWebHistory } from 'vue-router'

const routes = [
  {
    path: '/',
    component: () => import('@/views/HomeView.vue'),
    // props: true,
  },
  {
    path: '/products/:productId(\\d+)',
    component: () => import('@/views/ProductsView.vue'),
    props: true,
  },
  {
    path: '/about',
    component: () => import('@/views/AboutView.vue'),
  },
  {
    path: '/cart',
    component: () => import('@/views/CartView.vue'),
  },
  {
    path: '/:pathMatch(.*)*',
    component: () => import('@/views/NotFoundView.vue'),
  },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

export default router
