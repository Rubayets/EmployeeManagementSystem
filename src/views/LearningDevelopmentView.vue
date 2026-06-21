<script setup>
const materials = [
  { id: 1, title: 'Onboarding Guidelines 2023', type: 'pdf', size: '2.4 MB', author: 'HR Department', date: 'Oct 10, 2023', icon: '📄' },
  { id: 2, title: 'Cybersecurity Best Practices', type: 'video', size: '145 MB', author: 'IT Support', date: 'Sep 28, 2023', icon: '🎥' },
  { id: 3, title: 'Company Culture & Values', type: 'video', size: '210 MB', author: 'CEO Office', date: 'Aug 15, 2023', icon: '🎥' },
  { id: 4, title: 'Q3 Health & Safety Manual', type: 'pdf', size: '4.1 MB', author: 'HR Department', date: 'Jul 22, 2023', icon: '📄' },
  { id: 5, title: 'Leadership Training Seminar', type: 'video', size: '540 MB', author: 'External Coach', date: 'Jun 05, 2023', icon: '🎥' }
]
</script>

<template>
  <div class="learning-dev animate-fade-in">
    <header class="page-header">
      <div>
        <h1 class="page-title">Learning & Development</h1>
        <p class="page-subtitle">Manage and share training resources for your team.</p>
      </div>
      <div class="header-actions">
        <button class="btn btn-secondary">Upload PDF</button>
        <button class="btn btn-primary">Upload Video</button>
      </div>
    </header>

    <div class="materials-grid">
      <div 
        v-for="(item, index) in materials" 
        :key="item.id" 
        class="glass-card material-card animate-fade-in"
        :style="`animation-delay: ${(index + 1) * 100}ms`"
      >
        <div class="material-icon" :class="item.type">
          {{ item.icon }}
        </div>
        <div class="material-info">
          <h3 class="material-title">{{ item.title }}</h3>
          <p class="material-meta">{{ item.author }} • {{ item.date }}</p>
        </div>
        <div class="material-actions">
          <span class="size-badge">{{ item.size }}</span>
          <button class="btn btn-secondary btn-icon">⬇️</button>
        </div>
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
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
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
  background: linear-gradient(135deg, rgba(59, 130, 246, 0.1), rgba(59, 130, 246, 0.05));
  border: 1px solid rgba(59, 130, 246, 0.2);
}

.material-info {
  flex: 1;
}

.material-title {
  color: #fff;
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
