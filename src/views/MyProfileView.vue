<script setup>
import { computed, ref } from 'vue'
import { store } from '../store'

const currentEmployee = computed(() => {
  return store.employees.find(e => e.name === store.currentUser?.name)
})

const isEditing = ref(false)

const editData = ref({
  phone: currentEmployee.value?.phone || '',
  address: currentEmployee.value?.address || ''
})

const saveProfile = () => {
  if (currentEmployee.value) {
    store.updateProfile(currentEmployee.value.id, {
      phone: editData.value.phone,
      address: editData.value.address
    })
  }
  isEditing.value = false
}

const cancelEdit = () => {
  editData.value = {
    phone: currentEmployee.value?.phone || '',
    address: currentEmployee.value?.address || ''
  }
  isEditing.value = false
}
</script>

<template>
  <div class="profile-view animate-fade-in" v-if="currentEmployee">
    <header class="page-header">
      <div>
        <h1 class="page-title">My Profile</h1>
        <p class="page-subtitle">Manage your personal and contact information.</p>
      </div>
    </header>

    <div class="glass-card profile-card">
      <div class="profile-header">
        <img :src="currentEmployee.avatar" :alt="currentEmployee.name" class="profile-avatar" />
        <div class="profile-title">
          <h2>{{ currentEmployee.name }}</h2>
          <p>{{ currentEmployee.role }} • {{ currentEmployee.department }}</p>
          <span class="badge badge-success">{{ currentEmployee.status }}</span>
        </div>
      </div>

      <div class="profile-body">
        <div class="section-header">
          <h3>Contact Information</h3>
          <button class="btn btn-secondary btn-sm" v-if="!isEditing" @click="isEditing = true">Edit</button>
        </div>

        <div v-if="!isEditing" class="info-grid">
          <div class="info-item">
            <span class="label">Employee ID</span>
            <span class="value">{{ currentEmployee.id }}</span>
          </div>
          <div class="info-item">
            <span class="label">Phone Number</span>
            <span class="value">{{ currentEmployee.phone || 'Not provided' }}</span>
          </div>
          <div class="info-item">
            <span class="label">Home Address</span>
            <span class="value">{{ currentEmployee.address || 'Not provided' }}</span>
          </div>
        </div>

        <form v-else @submit.prevent="saveProfile" class="edit-form">
          <div class="form-group">
            <label for="phone">Phone Number</label>
            <input 
              id="phone" 
              type="text" 
              class="input-control" 
              v-model="editData.phone" 
              placeholder="(555) 123-4567"
              required 
            />
          </div>
          <div class="form-group">
            <label for="address">Home Address</label>
            <textarea 
              id="address" 
              class="input-control" 
              v-model="editData.address" 
              placeholder="123 Main St, City"
              rows="3"
              required
            ></textarea>
          </div>
          <div class="form-actions">
            <button type="button" class="btn btn-secondary" @click="cancelEdit">Cancel</button>
            <button type="submit" class="btn btn-primary">Save Changes</button>
          </div>
        </form>
      </div>
    </div>
  </div>
  <div v-else class="no-data">
    Profile not found.
  </div>
</template>

<style scoped>
.page-header {
  margin-bottom: 2rem;
}

.profile-card {
  max-width: 800px;
  padding: 2rem;
}

.profile-header {
  display: flex;
  align-items: center;
  gap: 2rem;
  padding-bottom: 2rem;
  border-bottom: 1px solid var(--border-color);
  margin-bottom: 2rem;
}

.profile-avatar {
  width: 100px;
  height: 100px;
  border-radius: 50%;
  border: 4px solid rgba(255, 255, 255, 0.1);
}

.profile-title h2 {
  margin: 0 0 0.5rem 0;
  color: var(--text-primary);
}

.profile-title p {
  margin: 0 0 0.75rem 0;
  color: var(--text-secondary);
  font-size: 1.1rem;
}

.badge {
  padding: 0.25rem 0.6rem;
  border-radius: var(--radius-full);
  font-size: 0.75rem;
  font-weight: 600;
}
.badge-success { background: rgba(16, 185, 129, 0.15); color: #10b981; }

.section-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1.5rem;
}

.section-header h3 {
  margin: 0;
  color: var(--text-primary);
}

.info-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1.5rem;
}

.info-item {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
}

.info-item .label {
  font-size: 0.85rem;
  color: var(--text-muted);
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

.info-item .value {
  font-size: 1.1rem;
  color: var(--text-primary);
}

.edit-form {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.form-actions {
  display: flex;
  justify-content: flex-end;
  gap: 1rem;
  margin-top: 1rem;
}

textarea.input-control {
  resize: vertical;
}

.no-data {
  text-align: center;
  padding: 3rem;
  color: var(--text-muted);
}
</style>
