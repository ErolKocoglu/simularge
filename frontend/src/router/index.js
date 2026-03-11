import { createRouter, createMemoryHistory, createWebHistory, createWebHashHistory } from 'vue-router';
import { useAuthStore } from 'src/stores/auth';

const routes = [
  {
    path: '/login',
    component: () => import('src/pages/LoginPage.vue'),
    meta: { guest: true },
  },
  {
    path: '/',
    component: () => import('src/layouts/MainLayout.vue'),
    meta: { requiresAuth: true },
    children: [
      {
        path: '',
        name: 'dashboard',
        component: () => import('src/pages/DashboardPage.vue'),
      },
      {
        path: 'users',
        name: 'users',
        component: () => import('src/pages/UsersPage.vue'),
        meta: { requiresAdmin: true },
      },
    ],
  },
  {
    path: '/:catchAll(.*)*',
    component: () => import('src/pages/ErrorNotFound.vue'),
  },
];

export default function (/* { store, ssrContext } */) {
  const createHistory = process.env.SERVER
    ? createMemoryHistory
    : (process.env.VUE_ROUTER_MODE === 'history' ? createWebHistory : createWebHashHistory);

  const Router = createRouter({
    scrollBehavior: () => ({ left: 0, top: 0 }),
    routes,
    history: createHistory(process.env.VUE_ROUTER_BASE),
  });

  // Navigation Guards
  Router.beforeEach((to, from, next) => {
    const authStore = useAuthStore();

    // Auth gerektiren sayfa ve giriş yapılmamış
    if (to.meta.requiresAuth && !authStore.isLoggedIn) {
      return next('/login');
    }

    // Admin gerektiren sayfa ve kullanıcı admin değil
    if (to.meta.requiresAdmin && !authStore.isAdmin) {
      return next('/');
    }

    // Guest-only sayfa (login) ve giriş yapılmış
    if (to.meta.guest && authStore.isLoggedIn) {
      return next('/');
    }

    next();
  });

  return Router;
}
