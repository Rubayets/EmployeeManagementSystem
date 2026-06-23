<script setup>
import { computed } from 'vue'
import { store } from '../store'

const filteredTasks = computed(() => {
  if (store.currentUser?.role === 'Employee' && store.currentUser?.department) {
    return store.tasks.filter(t => t.assignedTo === `Dept: ${store.currentUser.department}`)
  }
  return store.tasks
})

const toggleStatus = (task) => {
  if (task.status === 'Pending') {
    task.status = 'In Progress'
  } else if (task.status === 'In Progress') {
    task.status = 'Completed'
  } else {
    task.status = 'Pending'
  }
}

const getStatusClass = (status) => {
  if (status === 'Completed') return 'status-completed'
  if (status === 'In Progress') return 'status-progress'
  return 'status-pending'
}

const getPriorityClass = (priority) => {
  if (priority === 'High') return 'priority-high'
  if (priority === 'Medium') return 'priority-medium'
  return 'priority-low'
}
</script>

<template>
  <div class="tasks-view animate-fade-in">
    <header class="page-header">
      <div>
        <h1 class="page-title">My Tasks</h1>
        <p class="page-subtitle">Track and manage your assigned responsibilities.</p>
      </div>
      <div class="header-actions" v-if="store.currentUser?.role === 'HR Authority'">
        <button class="btn btn-primary">+ Assign Task</button>
      </div>
    </header>

    <div class="tasks-list">
      <div v-if="filteredTasks.length === 0" style="color: var(--text-muted); padding: 2rem 0;">
        No tasks assigned to your department yet.
      </div>
      <div 
        v-for="(task, index) in filteredTasks" 
        :key="task.id"
        class="glass-card task-card animate-fade-in"
        :style="`animation-delay: ${(index + 1) * 50}ms`"
      >
        <div class="task-content">
          <div class="task-header">
            <h3 class="task-title">{{ task.title }}</h3>
            <span class="badge" :class="getPriorityClass(task.priority)">{{ task.priority }}</span>
          </div>
          <p class="task-desc">{{ task.description }}</p>
          <div class="task-meta">
            <span class="meta-item">📅 Due: {{ task.dueDate }}</span>
            <span class="meta-item" v-if="store.currentUser?.role === 'HR Authority'">👤 Assigned To: {{ task.assignedTo }}</span>
          </div>
        </div>
        <div class="task-actions">
          <button 
            class="btn btn-secondary status-btn" 
            :class="getStatusClass(task.status)"
            @click="toggleStatus(task)"
          >
            {{ task.status }}
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.page-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  margin-bottom: 2rem;
}

.tasks-list {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.task-card {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1.5rem;
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}

.task-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 30px rgba(0, 0, 0, 0.2);
}

.task-content {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.task-header {
  display: flex;
  align-items: center;
  gap: 1rem;
}

.task-title {
  font-size: 1.125rem;
  font-weight: 600;
  color: var(--text-primary);
}

.task-desc {
  color: var(--text-secondary);
  font-size: 0.95rem;
  max-width: 800px;
}

.task-meta {
  display: flex;
  gap: 1.5rem;
  color: var(--text-muted);
  font-size: 0.85rem;
  font-weight: 500;
}

.task-actions {
  min-width: 140px;
  display: flex;
  justify-content: flex-end;
}

.badge {
  padding: 0.2rem 0.6rem;
  border-radius: var(--radius-full);
  font-size: 0.75rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

.priority-high {
  background: rgba(239, 68, 68, 0.15);
  color: #ef4444;
  border: 1px solid rgba(239, 68, 68, 0.3);
}

.priority-medium {
  background: rgba(245, 158, 11, 0.15);
  color: #f59e0b;
  border: 1px solid rgba(245, 158, 11, 0.3);
}

.priority-low {
  background: rgba(16, 185, 129, 0.15);
  color: #10b981;
  border: 1px solid rgba(16, 185, 129, 0.3);
}

.status-btn {
  width: 100%;
  font-weight: 600;
  border-radius: var(--radius-full);
  transition: all 0.3s ease;
  cursor: pointer;
}

.status-pending {
  background: rgba(255, 255, 255, 0.05);
  color: var(--text-secondary);
}

.status-progress {
  background: rgba(99, 102, 241, 0.15);
  color: var(--accent-primary);
  border-color: rgba(99, 102, 241, 0.3);
}

.status-completed {
  background: rgba(16, 185, 129, 0.15);
  color: #10b981;
  border-color: rgba(16, 185, 129, 0.3);
}
</style>
