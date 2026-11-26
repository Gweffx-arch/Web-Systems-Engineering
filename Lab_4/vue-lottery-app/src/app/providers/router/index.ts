import { createRouter, createWebHashHistory } from 'vue-router';
import { setupGuards } from './guards';

const router = createRouter({
  history: createWebHashHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: () => import('@/pages/home').then((m) => m.HomePage),
      meta: { title: 'Головна • LotteryApp' },
    },
    {
      path: '/about',
      name: 'about',
      component: () => import('@/pages/about').then((m) => m.AboutPage),
      meta: { title: 'Про автора • LotteryApp' },
    },
    {
      path: '/login',
      name: 'login',
      component: () => import('@/pages/login').then((m) => m.LoginPage),
      meta: { title: 'Вхід • LotteryApp', layout: 'auth' },
    },
    {
      path: '/users',
      name: 'users',
      component: () => import('@/pages/users').then((m) => m.UsersPage),
      meta: { requiresAuth: true, title: 'Користувачі • LotteryApp' },
      children: [
        {
          path: ':id/edit',
          name: 'user-edit',
          component: () => import('@/pages/users').then((m) => m.UserEditModal),
          props: true,
          meta: { requiresAuth: true, title: 'Редагування • LotteryApp' },
        },
      ],
    },
    {
      path: '/users/:id',
      name: 'user-details',
      component: () => import('@/pages/user-details').then((m) => m.UserDetailsPage),
      props: true,
      meta: { requiresAuth: true, title: 'Профіль • LotteryApp' },
    },
    {
      path: '/:pathMatch(.*)*',
      name: 'not-found',
      component: () => import('@/pages/not-found').then((m) => m.NotFoundPage),
      meta: { title: '404 • LotteryApp' },
    },
  ],
});

setupGuards(router);

export { router };
