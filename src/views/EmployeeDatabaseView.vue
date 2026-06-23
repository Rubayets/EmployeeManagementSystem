<script setup>
import { ref, computed } from 'vue'
import { store } from '../store'

const searchQuery = ref('')
const selectedDepartment = ref('')
const showAddModal = ref(false)
const showProfileModal = ref(false)
const selectedEmployee = ref(null)

const viewProfile = (emp) => {
  selectedEmployee.value = emp
  showProfileModal.value = true
}

const newEmployee = ref({
  name: '',
  role: '',
  department: 'Engineering',
  status: 'Active'
})

const filteredEmployees = computed(() => {
  return store.employees.filter(emp => {
    const matchesSearch = 
      emp.name.toLowerCase().includes(searchQuery.value.toLowerCase()) ||
      emp.role.toLowerCase().includes(searchQuery.value.toLowerCase()) ||
      emp.id.toLowerCase().includes(searchQuery.value.toLowerCase())
      
    const matchesDept = !selectedDepartment.value || emp.department === selectedDepartment.value
    
    return matchesSearch && matchesDept
  })
})

const handleAddEmployee = () => {
  if (!newEmployee.value.name.trim() || !newEmployee.value.role.trim()) return
  
  store.addEmployee({ ...newEmployee.value })
  showAddModal.value = false
  
  // Reset form
  newEmployee.value = {
    name: '',
    role: '',
    department: 'Engineering',
    status: 'Active'
  }
}

const getStatusBadge = (status) => {
  if (status === 'Active') return 'badge-success'
  if (status === 'On Leave') return 'badge-warning'
  if (status === 'Inactive') return 'badge-danger'
  return 'badge-accent'
}
</script>

<template>
  <div class="employee-db animate-fade-in">
    <header class="page-header">
      <div>
        <h1 class="page-title">Employee Database</h1>
        <p class="page-subtitle">Manage your workforce information and profiles.</p>
      </div>
      <button class="btn btn-primary" @click="showAddModal = true">+ Add Employee</button>
    </header>

    <div class="glass-card animate-fade-in delay-100">
      <div class="table-controls">
        <div class="input-group search-filter">
          <span class="search-icon">🔍</span>
          <input 
            type="text" 
            class="input-control" 
            placeholder="Search by name, role, or ID..." 
            v-model="searchQuery"
          />
        </div>
        <select class="input-control filter-select" v-model="selectedDepartment">
          <option value="">All Departments</option>
          <option value="Engineering">Engineering</option>
          <option value="Product">Product</option>
          <option value="Design">Design</option>
          <option value="Human Resources">Human Resources</option>
          <option value="Marketing">Marketing</option>
          <option value="Data">Data</option>
        </select>
      </div>

      <div class="data-table-container">
        <table class="data-table">
          <thead>
            <tr>
              <th>Employee</th>
              <th>Employee ID</th>
              <th>Role</th>
              <th>Department</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="emp in filteredEmployees" :key="emp.id" @click="viewProfile(emp)" class="clickable-row">
              <td>
                <div class="employee-cell">
                  <img :src="emp.avatar" :alt="emp.name" class="emp-avatar" />
                  <span class="font-medium text-white">{{ emp.name }}</span>
                </div>
              </td>
              <td>{{ emp.id }}</td>
              <td>{{ emp.role }}</td>
              <td>{{ emp.department }}</td>
              <td>
                <span class="badge" :class="getStatusBadge(emp.status)">{{ emp.status }}</span>
              </td>
              <td>
                <button class="btn btn-secondary btn-sm" @click.stop="viewProfile(emp)">View Profile</button>
              </td>
            </tr>
            <tr v-if="filteredEmployees.length === 0">
              <td colspan="5" class="text-center text-muted">No employees found.</td>
            </tr>
          </tbody>
        </table>
      </div>
      
      <div class="pagination">
        <span class="text-muted text-sm">Showing {{ filteredEmployees.length }} entries</span>
      </div>
    </div>

    <!-- View Profile Modal -->
    <div class="modal-overlay" v-if="showProfileModal" @click.self="showProfileModal = false">
      <div class="glass-card modal-content profile-modal">
        <div class="modal-header">
          <h3>Employee Profile</h3>
          <button class="modal-close" @click="showProfileModal = false">×</button>
        </div>
        <div class="modal-body profile-body" v-if="selectedEmployee">
          <div class="profile-header-sm">
            <img :src="selectedEmployee.avatar" :alt="selectedEmployee.name" class="profile-avatar-lg" />
            <div class="profile-info">
              <h2>{{ selectedEmployee.name }}</h2>
              <p>{{ selectedEmployee.role }}</p>
              <span class="badge" :class="getStatusBadge(selectedEmployee.status)">{{ selectedEmployee.status }}</span>
            </div>
          </div>
          
          <div class="info-section">
            <h4>Work Information</h4>
            <div class="info-grid">
              <div class="info-item">
                <span class="label">Employee ID</span>
                <span class="value">{{ selectedEmployee.id }}</span>
              </div>
              <div class="info-item">
                <span class="label">Department</span>
                <span class="value">{{ selectedEmployee.department }}</span>
              </div>
            </div>
          </div>

          <div class="info-section">
            <h4>Contact Information</h4>
            <div class="info-grid">
              <div class="info-item">
                <span class="label">Phone Number</span>
                <span class="value">{{ selectedEmployee.phone || 'Not provided' }}</span>
              </div>
              <div class="info-item">
                <span class="label">Home Address</span>
                <span class="value">{{ selectedEmployee.address || 'Not provided' }}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Add Employee Modal -->
    <div class="modal-overlay" v-if="showAddModal" @click.self="showAddModal = false">
      <div class="glass-card modal-content">
        <div class="modal-header">
          <h3>Add New Employee</h3>
          <button class="modal-close" @click="showAddModal = false">×</button>
        </div>
        <form @submit.prevent="handleAddEmployee">
          <div class="modal-body">
            <div class="form-group">
              <label for="emp-name">Full Name</label>
              <input 
                id="emp-name" 
                type="text" 
                class="input-control" 
                v-model="newEmployee.name" 
                placeholder="e.g., John Doe" 
                required 
              />
            </div>
            <div class="form-group">
              <label for="emp-role">Role</label>
              <input 
                id="emp-role" 
                type="text" 
                class="input-control" 
                v-model="newEmployee.role" 
                placeholder="e.g., Software Engineer" 
                required 
              />
            </div>
            <div class="form-group">
              <label for="emp-dept">Department</label>
              <select id="emp-dept" class="input-control" v-model="newEmployee.department">
                <option value="Engineering">Engineering</option>
                <option value="Product">Product</option>
                <option value="Design">Design</option>
                <option value="Human Resources">Human Resources</option>
                <option value="Marketing">Marketing</option>
                <option value="Data">Data</option>
              </select>
            </div>
            <div class="form-group">
              <label for="emp-status">Status</label>
              <select id="emp-status" class="input-control" v-model="newEmployee.status">
                <option value="Active">Active</option>
                <option value="On Leave">On Leave</option>
                <option value="Inactive">Inactive</option>
              </select>
            </div>
          </div>
          <div class="modal-footer">
            <button type="button" class="btn btn-secondary" @click="showAddModal = false">Cancel</button>
            <button type="submit" class="btn btn-primary">Add Employee</button>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<style scoped>
.table-controls {
  display: flex;
  gap: 1rem;
  margin-bottom: 1.5rem;
}

.search-filter {
  flex: 1;
}

.search-filter .input-control {
  padding-left: 2.5rem;
}

.search-icon {
  position: absolute;
  left: 1rem;
  color: var(--text-muted);
}

.filter-select {
  width: 200px;
}

.employee-cell {
  display: flex;
  align-items: center;
  gap: 1rem;
}

.emp-avatar {
  width: 36px;
  height: 36px;
  border-radius: 50%;
}

.font-medium {
  font-weight: 500;
}

.text-white {
  color: var(--text-primary);
}

.pagination {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 1.5rem;
  padding-top: 1.5rem;
  border-top: 1px solid var(--border-color);
}

.text-sm {
  font-size: 0.875rem;
}

.text-center {
  text-align: center;
}

.clickable-row {
  cursor: pointer;
  transition: background-color 0.2s;
}

.clickable-row:hover {
  background-color: rgba(255, 255, 255, 0.05);
}

.btn-sm {
  padding: 0.25rem 0.5rem;
  font-size: 0.75rem;
}

/* Profile Modal Styles */
.profile-modal {
  max-width: 500px;
}

.profile-body {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.profile-header-sm {
  display: flex;
  align-items: center;
  gap: 1.5rem;
  padding-bottom: 1.5rem;
  border-bottom: 1px solid var(--border-color);
}

.profile-avatar-lg {
  width: 80px;
  height: 80px;
  border-radius: 50%;
  border: 3px solid rgba(255, 255, 255, 0.1);
}

.profile-info h2 {
  margin: 0 0 0.25rem 0;
  font-size: 1.25rem;
  color: var(--text-primary);
}

.profile-info p {
  margin: 0 0 0.5rem 0;
  color: var(--text-secondary);
  font-size: 0.9rem;
}

.info-section h4 {
  margin: 0 0 1rem 0;
  color: var(--accent-primary);
  font-size: 0.95rem;
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

.info-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1rem;
}

.info-item {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
}

.info-item .label {
  font-size: 0.75rem;
  color: var(--text-muted);
  text-transform: uppercase;
}

.info-item .value {
  font-size: 0.95rem;
  color: var(--text-primary);
}

</style>
