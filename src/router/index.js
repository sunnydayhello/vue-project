import { createRouter, createWebHistory } from 'vue-router'
import DefaultLayout from '../layouts/DefaultLayout.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      redirect: '/login'
    },
    {
      path: '/login',
      name: 'login',
      component: () => import('../views/Login.vue')
    },
    {
      path: '/main',
      component: DefaultLayout,
      children: [
        {
          path: '',
          redirect: 'dashboard'
        },
        {
          path: 'dashboard',
          name: 'dashboard',
          component: () => import('../views/Dashboard.vue')
        },
        {
          path: 'mapping',
          name: 'mapping',
          component: () => import('../views/MappingConfig.vue')
        },
        {
          path: 'api-test',
          name: 'api-test',
          component: () => import('../views/ApiTest.vue')
        },
        {
          path: 'patient/:id?',
          name: 'patient',
          component: () => import('../views/PatientView.vue')
        }
      ]
    }
  ]
})


export default router