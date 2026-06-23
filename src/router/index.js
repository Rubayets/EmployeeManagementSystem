import { createRouter, createWebHistory } from 'vue-router'
import { store } from '../store'
import DashboardView from '../views/DashboardView.vue'
import TimeAttendanceView from '../views/TimeAttendanceView.vue'
import LearningDevelopmentView from '../views/LearningDevelopmentView.vue'
import EmployeeDatabaseView from '../views/EmployeeDatabaseView.vue'
import LoginView from '../views/LoginView.vue'
import TasksView from '../views/TasksView.vue'
import DepartmentsView from '../views/DepartmentsView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/login',
      name: 'login',
      component: LoginView
    },
    {
      path: '/',
      name: 'dashboard',
      component: DashboardView,
      meta: { requiresAuth: true }
    },
    {
      path: '/tasks',
      name: 'tasks',
      component: TasksView,
      meta: { requiresAuth: true }
    },
    {
      path: '/time-attendance',
      name: 'time-attendance',
      component: TimeAttendanceView,
      meta: { requiresAuth: true, requiresHR: true }
    },
    {
      path: '/departments',
      name: 'departments',
      component: () => import('../views/DepartmentsView.vue'),
      meta: { requiresAuth: true, requiresHR: true }
    },
    {
      path: '/notices',
      name: 'notices',
      component: () => import('../views/NoticeBoardView.vue'),
      meta: { requiresAuth: true, requiresHR: true }
    },
    {
      path: '/salary-management',
      name: 'salary-management',
      component: () => import('../views/SalaryManagementView.vue'),
      meta: { requiresAuth: true, requiresHR: true }
    },
    {
      path: '/my-salary',
      name: 'my-salary',
      component: () => import('../views/MySalaryView.vue'),
      meta: { requiresAuth: true, requiresEmployee: true }
    },
    {
      path: '/my-profile',
      name: 'my-profile',
      component: () => import('../views/MyProfileView.vue'),
      meta: { requiresAuth: true, requiresEmployee: true }
    },
    {
      path: '/learning-development',
      name: 'learning-development',
      component: LearningDevelopmentView,
      meta: { requiresAuth: true }
    },
    {
      path: '/employee-database',
      name: 'employee-database',
      component: EmployeeDatabaseView,
      meta: { requiresAuth: true, requiresHR: true }
    }
  ]
})

router.beforeEach((to, from, next) => {
  if (to.meta.requiresAuth && !store.currentUser) {
    return next('/login')
  } 
  if (to.path === '/login' && store.currentUser) {
    return next('/')
  }
  
  if (to.meta.requiresHR && store.currentUser?.role === 'Employee') {
    return next('/')
  }
  
  next()
})

export default router
