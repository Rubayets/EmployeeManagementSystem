<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { store } from '../store'

const route = useRoute()

const allMenuItems = [
  { name: 'Dashboard', path: '/', icon: '📊' },
  { name: 'My Profile', path: '/my-profile', icon: '👤', requiresEmployee: true },
  { name: 'My Tasks', path: '/tasks', icon: '✅', requiresEmployee: true },
  { name: 'My Salary', path: '/my-salary', icon: '💰', requiresEmployee: true },
  { name: 'Departments', path: '/departments', icon: '🏢', requiresHR: true },
  { name: 'Notice Board', path: '/notices', icon: '📢', requiresHR: true },
  { name: 'Salary Management', path: '/salary-management', icon: '💵', requiresHR: true },
  { name: 'Time & Attendance', path: '/time-attendance', icon: '⏱️', requiresHR: true },
  { name: 'Learning & Dev', path: '/learning-development', icon: '🎓' },
  { name: 'Employee Database', path: '/employee-database', icon: '👥', requiresHR: true }
]

const menuItems = computed(() => {
  return allMenuItems.filter(item => {
    if (item.requiresHR && store.currentUser?.role === 'Employee') return false
    if (item.requiresEmployee && store.currentUser?.role === 'HR Authority') return false
    return true
  })
})
</script>

<template>
  <aside class="sidebar glass-card">
    <div class="logo">
      <div class="logo-icon"></div>
      <h2>Nexus HR</h2>
    </div>
    
    <nav class="nav-menu">
      <router-link 
        v-for="item in menuItems" 
        :key="item.path" 
        :to="item.path"
        class="nav-item"
        :class="{ active: route.path === item.path }"
      >
        <span class="icon">{{ item.icon }}</span>
        {{ item.name }}
      </router-link>
    </nav>
  </aside>
</template>

<style scoped>
.sidebar {
  width: 260px;
  height: calc(100vh - 2rem);
  margin: 1rem 0 1rem 1rem;
  display: flex;
  flex-direction: column;
  padding: 1.5rem;
  background: var(--bg-secondary);
  border: 1px solid var(--border-color);
}

.logo {
  display: flex;
  align-items: center;
  gap: 1rem;
  margin-bottom: 3rem;
  padding: 0 0.5rem;
}

.logo-icon {
  width: 32px;
  height: 32px;
  background: linear-gradient(135deg, var(--accent-primary), var(--accent-hover));
  border-radius: 8px;
  box-shadow: var(--shadow-glow);
}

.logo h2 {
  font-size: 1.25rem;
  font-weight: 700;
  color: var(--text-primary);
  letter-spacing: -0.02em;
}

.nav-menu {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.nav-item {
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 0.875rem 1rem;
  border-radius: var(--radius-md);
  color: var(--text-secondary);
  text-decoration: none;
  font-weight: 500;
  font-size: 0.95rem;
  transition: var(--transition);
}

.nav-item:hover {
  background: rgba(255, 255, 255, 0.05);
  color: var(--text-primary);
}

.nav-item.active {
  background: var(--accent-glow);
  color: var(--accent-primary);
  border-left: 3px solid var(--accent-primary);
}

.icon {
  font-size: 1.25rem;
  opacity: 0.9;
}
</style>
