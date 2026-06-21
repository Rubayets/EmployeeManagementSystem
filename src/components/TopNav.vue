<script setup>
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
      <button class="btn btn-secondary icon-btn">🔔</button>
      <div class="user-profile">
        <img src="https://ui-avatars.com/api/?name=Admin+User&background=3b82f6&color=fff" alt="Admin" class="avatar" />
        <div class="user-info">
          <span class="user-name">Admin User</span>
          <span class="user-role">HR Manager</span>
        </div>
      </div>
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
  background: var(--bg-primary);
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
  cursor: pointer;
  padding: 0.5rem;
  border-radius: var(--radius-md);
  transition: var(--transition);
}

.user-profile:hover {
  background: var(--glass-bg);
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
</style>
