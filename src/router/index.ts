import { createRouter, createWebHistory } from 'vue-router'

import LoginView from '@/views/LoginView.vue'
import RegisterView from '@/views/RegaisterView.vue'
import ContactsView from '@/views/ContactsView.vue'

const router = createRouter({
  history: createWebHistory(),

  routes: [
    {
      path: '/',

      redirect: '/login',
    },

    {
      path: '/login',

      name: 'login',

      component: LoginView,
    },

    {
      path: '/register',

      name: 'register',

      component: RegisterView,
    },

    {
      path: '/contacts',

      name: 'contacts',

      component: ContactsView,
    },

    {
      path: '/:pathMatch(.*)*',

      redirect: '/login',
    },
  ],
})

export default router
