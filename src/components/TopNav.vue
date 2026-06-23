<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { store } from '../store'

const router = useRouter()
const showNotifications = ref(false)

const handleLogout = () => {
  store.logout()
  router.push('/login')
}
</script>

<template>
  <header class="top-nav">
    <div class="search-bar">
      <div class="input-group">
        <span class="search-icon">🔍</span>
        <input type="text" class="input-control" placeholder="Search employees, departments..." />
      </div>
    </div>
    
    <div class="user-actions">
      <button class="btn btn-secondary icon-btn" @click="store.toggleTheme()" title="Toggle Theme">
        {{ store.theme === 'dark' ? '☀️' : '🌙' }}
      </button>

      <div class="notification-wrapper">
        <button class="btn btn-secondary icon-btn" @click="showNotifications = !showNotifications">
          🔔
          <span class="notification-badge" v-if="store.announcements.length > 0">{{ store.announcements.length }}</span>
        </button>
        
        <div class="notification-dropdown glass-card animate-fade-in" v-if="showNotifications">
          <div class="dropdown-header">
            <h4>Announcements</h4>
          </div>
          <div class="dropdown-body">
            <div v-if="store.announcements.length === 0" class="no-notices">No new announcements.</div>
            <div v-else class="notice-item" v-for="notice in store.announcements" :key="notice.id">
              <h5>{{ notice.title }}</h5>
              <p>{{ notice.message }}</p>
              <span class="notice-meta">{{ notice.date }} • {{ notice.author }}</span>
            </div>
          </div>
        </div>
      </div>
      
      <div class="user-profile" v-if="store.currentUser">
        <img :src="store.currentUser.avatar" :alt="store.currentUser.name" class="avatar" />
        <div class="user-info">
          <span class="user-name">{{ store.currentUser.name }}</span>
          <span class="user-role">{{ store.currentUser.role }}</span>
        </div>
      </div>

      <button class="btn btn-secondary btn-sm" @click="handleLogout" v-if="store.currentUser">
        Logout
      </button>
    </div>
  </header>
</template>

<style scoped>
.top-nav {
  height: 80px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 2rem;
  border-bottom: 1px solid var(--border-color);
  background: rgba(7, 9, 14, 0.8);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  z-index: 10;
}

.search-bar {
  width: 400px;
}

.search-bar .input-control {
  padding-left: 2.5rem;
  background: var(--glass-bg);
  border-radius: var(--radius-full);
}

.search-icon {
  position: absolute;
  left: 1rem;
  color: var(--text-muted);
}

.user-actions {
  display: flex;
  align-items: center;
  gap: 1.5rem;
}

.icon-btn {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  padding: 0;
  display: flex;
  align-items: center;
  justify-content: center;
}

.user-profile {
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 0.5rem;
  border-radius: var(--radius-md);
}

.avatar {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  object-fit: cover;
}

.user-info {
  display: flex;
  flex-direction: column;
}

.user-name {
  font-weight: 600;
  font-size: 0.875rem;
  color: var(--text-primary);
}

.user-role {
  font-size: 0.75rem;
  color: var(--text-muted);
}

.btn-sm {
  padding: 0.4rem 0.8rem;
  font-size: 0.75rem;
}

.notification-wrapper {
  position: relative;
}

.notification-badge {
  position: absolute;
  top: -5px;
  right: -5px;
  background: var(--danger);
  color: white;
  font-size: 0.65rem;
  font-weight: bold;
  padding: 0.15rem 0.35rem;
  border-radius: 10px;
  border: 2px solid var(--bg-primary);
}

.notification-dropdown {
  position: absolute;
  top: 120%;
  right: -10px;
  width: 320px;
  padding: 0;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  z-index: 50;
  box-shadow: var(--shadow-md);
}

.dropdown-header {
  padding: 1rem;
  border-bottom: 1px solid var(--border-color);
  background: rgba(0, 0, 0, 0.2);
}

.dropdown-header h4 {
  font-size: 0.9rem;
  font-weight: 600;
  margin: 0;
}

.dropdown-body {
  max-height: 350px;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
}

.no-notices {
  padding: 2rem;
  text-align: center;
  color: var(--text-muted);
  font-size: 0.85rem;
}

.notice-item {
  padding: 1rem;
  border-bottom: 1px solid var(--border-color);
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
}

.notice-item:last-child {
  border-bottom: none;
}

.notice-item h5 {
  font-size: 0.85rem;
  font-weight: 600;
  color: var(--text-primary);
  margin: 0;
}

.notice-item p {
  font-size: 0.8rem;
  color: var(--text-secondary);
  line-height: 1.4;
  margin: 0;
}

.notice-meta {
  font-size: 0.7rem;
  color: var(--text-muted);
  margin-top: 0.25rem;
}
</style>
