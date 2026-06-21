<script setup>
import { RouterView } from 'vue-router'
import Sidebar from './components/Sidebar.vue'
import TopNav from './components/TopNav.vue'
</script>

<template>
  <div class="app-container">
    <Sidebar />
    <main class="main-content">
      <TopNav />
      <div class="content-area">
        <RouterView />
      </div>
    </main>
  </div>
</template>

<style scoped>
.app-container {
  display: flex;
  height: 100vh;
  width: 100vw;
  background-color: var(--bg-primary);
}

.main-content {
  flex: 1;
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

.content-area {
  flex: 1;
  overflow-y: auto;
  padding: 2rem;
}
</style>
