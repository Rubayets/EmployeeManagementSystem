<script setup>
import { ref } from 'vue'
import { store } from '../store'

const showUploadModal = ref(false)
const newMaterial = ref({
  title: '',
  type: 'pdf',
  size: '',
  author: 'HR Department',
  icon: '📄'
})

const openUploadModal = (type) => {
  newMaterial.value.type = type
  newMaterial.value.icon = type === 'pdf' ? '📄' : '🎥'
  newMaterial.value.title = ''
  newMaterial.value.size = type === 'pdf' ? '1.5 MB' : '120 MB'
  showUploadModal.value = true
}

const handleUpload = () => {
  if (!newMaterial.value.title.trim()) return
  
  store.addMaterial({ ...newMaterial.value })
  showUploadModal.value = false
}
</script>

<template>
  <div class="learning-dev animate-fade-in">
    <header class="page-header">
      <div>
        <h1 class="page-title">Learning & Development</h1>
        <p class="page-subtitle">Manage and share training resources for your team.</p>
      </div>
      <div class="header-actions" v-if="store.currentUser?.role === 'HR Authority'">
        <button class="btn btn-secondary" @click="openUploadModal('pdf')">Upload PDF</button>
        <button class="btn btn-primary" @click="openUploadModal('video')">Upload Video</button>
      </div>
    </header>

    <div class="materials-grid">
      <div 
        v-for="(item, index) in store.materials" 
        :key="item.id" 
        class="glass-card material-card animate-fade-in"
        :style="`animation-delay: ${(index + 1) * 50}ms`"
      >
        <div class="material-icon" :class="item.type">
          {{ item.icon }}
        </div>
        <div class="material-info">
          <h3 class="material-title" :title="item.title">{{ item.title }}</h3>
          <p class="material-meta">{{ item.author }} • {{ item.date }}</p>
        </div>
        <div class="material-actions">
          <span class="size-badge">{{ item.size }}</span>
          <button class="btn btn-secondary btn-icon">⬇️</button>
        </div>
      </div>
    </div>

    <!-- Upload Modal -->
    <div class="modal-overlay" v-if="showUploadModal" @click.self="showUploadModal = false">
      <div class="glass-card modal-content">
        <div class="modal-header">
          <h3>Upload {{ newMaterial.type === 'pdf' ? 'PDF Document' : 'Video Module' }}</h3>
          <button class="modal-close" @click="showUploadModal = false">×</button>
        </div>
        <form @submit.prevent="handleUpload">
          <div class="modal-body">
            <div class="form-group">
              <label for="material-title">Title / Name</label>
              <input 
                id="material-title" 
                type="text" 
                class="input-control" 
                v-model="newMaterial.title" 
                placeholder="e.g., Q3 Onboarding Guide" 
                required 
              />
            </div>
            <div class="form-group">
              <label for="material-author">Author / Department</label>
              <input 
                id="material-author" 
                type="text" 
                class="input-control" 
                v-model="newMaterial.author" 
                placeholder="e.g., HR Department" 
              />
            </div>
            <div class="form-group">
              <label for="material-size">Simulated File Size</label>
              <input 
                id="material-size" 
                type="text" 
                class="input-control" 
                v-model="newMaterial.size" 
                placeholder="e.g., 2.5 MB" 
              />
            </div>
          </div>
          <div class="modal-footer">
            <button type="button" class="btn btn-secondary" @click="showUploadModal = false">Cancel</button>
            <button type="submit" class="btn btn-primary">Upload Material</button>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<style scoped>
.header-actions {
  display: flex;
  gap: 1rem;
}

.materials-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
  gap: 1.5rem;
}

.material-card {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.material-icon {
  height: 140px;
  border-radius: var(--radius-md);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 3rem;
  background: var(--bg-secondary);
}

.material-icon.pdf {
  background: linear-gradient(135deg, rgba(239, 68, 68, 0.1), rgba(239, 68, 68, 0.05));
  border: 1px solid rgba(239, 68, 68, 0.2);
}

.material-icon.video {
  background: linear-gradient(135deg, rgba(99, 102, 241, 0.1), rgba(99, 102, 241, 0.05));
  border: 1px solid rgba(99, 102, 241, 0.2);
}

.material-info {
  flex: 1;
}

.material-title {
  color: var(--text-primary);
  font-size: 1rem;
  font-weight: 600;
  margin-bottom: 0.25rem;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.material-meta {
  color: var(--text-muted);
  font-size: 0.8rem;
}

.material-actions {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 0.5rem;
}

.size-badge {
  font-size: 0.75rem;
  color: var(--text-secondary);
  background: var(--bg-primary);
  padding: 0.25rem 0.5rem;
  border-radius: var(--radius-md);
}

.btn-icon {
  padding: 0.4rem;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
}
</style>
