<script setup>
import { ref } from 'vue'
import { store } from '../store'

const showAddModal = ref(false)
const newNotice = ref({
  title: '',
  message: ''
})

const handleAddNotice = () => {
  if (!newNotice.value.title || !newNotice.value.message) return
  
  store.addAnnouncement({ 
    title: newNotice.value.title,
    message: newNotice.value.message,
    author: store.currentUser.name
  })
  
  showAddModal.value = false
  newNotice.value = { title: '', message: '' }
}
</script>

<template>
  <div class="notices-view animate-fade-in">
    <header class="page-header">
      <div>
        <h1 class="page-title">Notice Board</h1>
        <p class="page-subtitle">Manage company announcements and alerts.</p>
      </div>
      <div class="header-actions">
        <button class="btn btn-primary" @click="showAddModal = true">📢 Post Announcement</button>
      </div>
    </header>

    <div class="notices-list">
      <div 
        v-for="(notice, index) in store.announcements" 
        :key="notice.id"
        class="glass-card notice-card animate-fade-in"
        :style="`animation-delay: ${(index + 1) * 50}ms`"
      >
        <div class="notice-header">
          <div>
            <h3 class="notice-title">{{ notice.title }}</h3>
            <span class="notice-date">{{ notice.date }}</span>
          </div>
          <button class="btn btn-danger btn-sm" @click="store.deleteAnnouncement(notice.id)" title="Delete Announcement">Delete</button>
        </div>
        <p class="notice-message">{{ notice.message }}</p>
        <div class="notice-footer">
          <span class="notice-author">Posted by: {{ notice.author }}</span>
        </div>
      </div>
    </div>

    <!-- Post Notice Modal -->
    <div class="modal-overlay" v-if="showAddModal" @click.self="showAddModal = false">
      <div class="glass-card modal-content">
        <div class="modal-header">
          <h3>Post New Announcement</h3>
          <button class="modal-close" @click="showAddModal = false">×</button>
        </div>
        <form @submit.prevent="handleAddNotice">
          <div class="modal-body">
            <div class="form-group">
              <label for="notice-title">Announcement Title</label>
              <input 
                id="notice-title" 
                type="text" 
                class="input-control" 
                v-model="newNotice.title" 
                placeholder="e.g., Office Closure on Friday" 
                required 
              />
            </div>
            <div class="form-group">
              <label for="notice-message">Message</label>
              <textarea 
                id="notice-message" 
                class="input-control" 
                rows="4"
                v-model="newNotice.message" 
                placeholder="Type the announcement details here..."
                required
              ></textarea>
            </div>
          </div>
          <div class="modal-footer">
            <button type="button" class="btn btn-secondary" @click="showAddModal = false">Cancel</button>
            <button type="submit" class="btn btn-primary">Post Announcement</button>
          </div>
        </form>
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

.notices-list {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  max-width: 800px;
}

.notice-card {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  padding: 1.5rem;
  border-left: 4px solid var(--accent-primary);
}

.notice-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.notice-title {
  font-size: 1.25rem;
  font-weight: 600;
  color: var(--text-primary);
}

.notice-date {
  font-size: 0.85rem;
  color: var(--text-muted);
}

.notice-message {
  font-size: 1rem;
  color: var(--text-secondary);
  line-height: 1.6;
}

.notice-footer {
  margin-top: 0.5rem;
  padding-top: 1rem;
  border-top: 1px solid var(--border-color);
  font-size: 0.85rem;
  color: var(--text-muted);
}

textarea.input-control {
  resize: vertical;
  min-height: 100px;
}
</style>
