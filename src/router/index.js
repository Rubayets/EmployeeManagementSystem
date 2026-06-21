import { createRouter, createWebHistory } from 'vue-router'
import DashboardView from '../views/DashboardView.vue'
import TimeAttendanceView from '../views/TimeAttendanceView.vue'
import LearningDevelopmentView from '../views/LearningDevelopmentView.vue'
import EmployeeDatabaseView from '../views/EmployeeDatabaseView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'dashboard',
      component: DashboardView
    },
    {
      path: '/time-attendance',
      name: 'time-attendance',
      component: TimeAttendanceView
    },
    {
      path: '/learning-development',
      name: 'learning-development',
      component: LearningDevelopmentView
    },
    {
      path: '/employee-database',
      name: 'employee-database',
      component: EmployeeDatabaseView
    }
  ]
})

export default router
