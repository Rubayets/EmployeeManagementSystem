<script setup>
import { ref, computed } from 'vue'
import { store } from '../store'

const showAddModal = ref(false)
const showDetailsModal = ref(false)
const showAssignModal = ref(false)
const selectedDept = ref(null)

const newTask = ref({
  title: '',
  description: '',
  priority: 'Medium',
  dueDate: ''
})

const newDept = ref({
  name: '',
  head: '',
  icon: '🏢'
})

const handleAddDepartment = () => {
  if (!newDept.value.name) return
  
  store.addDepartment({ ...newDept.value })
  showAddModal.value = false
  newDept.value = { name: '', head: '', icon: '🏢' }
}

const openDetails = (dept) => {
  selectedDept.value = dept
  showDetailsModal.value = true
}

const openAssignTask = (dept) => {
  selectedDept.value = dept
  newTask.value = { title: '', description: '', priority: 'Medium', dueDate: '' }
  showAssignModal.value = true
}

const handleAssignTask = () => {
  if (!newTask.value.title) return
  store.tasks.push({
    id: Date.now(),
    title: newTask.value.title,
    description: newTask.value.description,
    dueDate: newTask.value.dueDate || 'No Due Date',
    status: 'Pending',
    priority: newTask.value.priority,
    assignedTo: `Dept: ${selectedDept.value.name}`
  })
  showAssignModal.value = false
}

const deptEmployees = computed(() => {
  if (!selectedDept.value) return []
  return store.employees.filter(emp => emp.department === selectedDept.value.name)
})
</script>

<template>
  <div class="departments-view animate-fade-in">
    <header class="page-header">
      <div>
        <h1 class="page-title">Departments</h1>
        <p class="page-subtitle">Manage organizational units and department heads.</p>
      </div>
      <div class="header-actions" v-if="store.currentUser?.role === 'HR Authority'">
        <button class="btn btn-primary" @click="showAddModal = true">+ Add Department</button>
      </div>
    </header>

    <div class="departments-grid">
      <div 
        v-for="(dept, index) in store.departments" 
        :key="dept.id" 
        class="glass-card dept-card animate-fade-in"
        :style="`animation-delay: ${(index + 1) * 50}ms`"
      >
        <div class="dept-header">
          <div class="dept-icon">{{ dept.icon }}</div>
          <div class="dept-status" :class="dept.status.toLowerCase()">{{ dept.status }}</div>
        </div>
        <div class="dept-info">
          <h3 class="dept-name">{{ dept.name }}</h3>
          <p class="dept-head">Head: <span>{{ dept.head || 'Unassigned' }}</span></p>
        </div>
        <div class="dept-footer">
          <div class="stat">
            <span class="stat-value">{{ store.employees.filter(e => e.department === dept.name).length }}</span>
            <span class="stat-label">Employees</span>
          </div>
          <div style="display: flex; gap: 0.5rem;">
            <button class="btn btn-primary btn-sm" @click="openAssignTask(dept)">Assign Task</button>
            <button class="btn btn-secondary btn-sm" @click="openDetails(dept)">View Details</button>
          </div>
        </div>
      </div>
    </div>

    <!-- Add Department Modal -->
    <div class="modal-overlay" v-if="showAddModal" @click.self="showAddModal = false">
      <div class="glass-card modal-content">
        <div class="modal-header">
          <h3>Add New Department</h3>
          <button class="modal-close" @click="showAddModal = false">×</button>
        </div>
        <form @submit.prevent="handleAddDepartment">
          <div class="modal-body">
            <div class="form-group">
              <label for="dept-name">Department Name</label>
              <input 
                id="dept-name" 
                type="text" 
                class="input-control" 
                v-model="newDept.name" 
                placeholder="e.g., Sales" 
                required 
              />
            </div>
            <div class="form-group">
              <label for="dept-head">Department Head</label>
              <input 
                id="dept-head" 
                type="text" 
                class="input-control" 
                v-model="newDept.head" 
                placeholder="e.g., Jane Doe" 
              />
            </div>
            <div class="form-group">
              <label for="dept-icon">Icon (Emoji)</label>
              <input 
                id="dept-icon" 
                type="text" 
                class="input-control" 
                v-model="newDept.icon" 
                placeholder="e.g., 🏢" 
              />
            </div>
          </div>
          <div class="modal-footer">
            <button type="button" class="btn btn-secondary" @click="showAddModal = false">Cancel</button>
            <button type="submit" class="btn btn-primary">Save Department</button>
          </div>
        </form>
      </div>
    </div>

    <!-- Department Details Modal -->
    <div class="modal-overlay" v-if="showDetailsModal" @click.self="showDetailsModal = false">
      <div class="glass-card modal-content" style="max-width: 600px;">
        <div class="modal-header">
          <h3>{{ selectedDept?.name }} - Employees</h3>
          <button class="modal-close" @click="showDetailsModal = false">×</button>
        </div>
        <div class="modal-body" style="max-height: 400px; overflow-y: auto;">
          <div v-if="deptEmployees.length === 0" style="color: var(--text-muted); text-align: center; padding: 2rem;">
            No employees found in this department.
          </div>
          <div class="employee-list" v-else>
            <div class="employee-item" v-for="emp in deptEmployees" :key="emp.id">
              <img :src="emp.avatar" :alt="emp.name" class="emp-avatar" />
              <div class="emp-details">
                <span class="emp-name" style="color: var(--text-primary); font-weight: 600;">{{ emp.name }}</span>
                <span class="emp-role" style="color: var(--text-muted); font-size: 0.8rem;">{{ emp.role }}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Assign Task Modal -->
    <div class="modal-overlay" v-if="showAssignModal" @click.self="showAssignModal = false">
      <div class="glass-card modal-content">
        <div class="modal-header">
          <h3>Assign Task to {{ selectedDept?.name }}</h3>
          <button class="modal-close" @click="showAssignModal = false">×</button>
        </div>
        <form @submit.prevent="handleAssignTask">
          <div class="modal-body">
            <div class="form-group">
              <label for="task-title">Task Title</label>
              <input 
                id="task-title" 
                type="text" 
                class="input-control" 
                v-model="newTask.title" 
                placeholder="e.g., Update Q3 Objectives" 
                required 
              />
            </div>
            <div class="form-group">
              <label for="task-desc">Description</label>
              <input 
                id="task-desc" 
                type="text" 
                class="input-control" 
                v-model="newTask.description" 
                placeholder="Brief description of the task..." 
              />
            </div>
            <div style="display: flex; gap: 1rem;">
              <div class="form-group" style="flex: 1;">
                <label for="task-priority">Priority</label>
                <select id="task-priority" class="input-control" v-model="newTask.priority">
                  <option value="High">High</option>
                  <option value="Medium">Medium</option>
                  <option value="Low">Low</option>
                </select>
              </div>
              <div class="form-group" style="flex: 1;">
                <label for="task-date">Due Date</label>
                <input 
                  id="task-date" 
                  type="text" 
                  class="input-control" 
                  v-model="newTask.dueDate" 
                  placeholder="e.g., Jun 30, 2026" 
                />
              </div>
            </div>
          </div>
          <div class="modal-footer">
            <button type="button" class="btn btn-secondary" @click="showAssignModal = false">Cancel</button>
            <button type="submit" class="btn btn-primary">Assign Task</button>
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

.departments-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 1.5rem;
}

.dept-card {
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
  padding: 1.5rem;
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}

.dept-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 30px rgba(0, 0, 0, 0.2);
}

.dept-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
}

.dept-icon {
  width: 48px;
  height: 48px;
  background: var(--bg-primary);
  border-radius: var(--radius-md);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.5rem;
  border: 1px solid var(--border-color);
}

.dept-status {
  padding: 0.25rem 0.75rem;
  border-radius: var(--radius-full);
  font-size: 0.75rem;
  font-weight: 600;
  text-transform: uppercase;
}

.dept-status.active {
  background: rgba(16, 185, 129, 0.15);
  color: #10b981;
}

.dept-info {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
}

.dept-name {
  font-size: 1.25rem;
  font-weight: 600;
  color: var(--text-primary);
}

.dept-head {
  color: var(--text-muted);
  font-size: 0.875rem;
}

.dept-head span {
  color: var(--text-secondary);
  font-weight: 500;
}

.dept-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 0.5rem;
  padding-top: 1rem;
  border-top: 1px solid rgba(255, 255, 255, 0.05);
}

.stat {
  display: flex;
  flex-direction: column;
}

.stat-value {
  font-size: 1.25rem;
  font-weight: 700;
  color: var(--text-primary);
}

.stat-label {
  font-size: 0.75rem;
  color: var(--text-muted);
}

.employee-list {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.employee-item {
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 0.75rem;
  background: var(--bg-secondary);
  border-radius: var(--radius-md);
  border: 1px solid var(--border-color);
}

.emp-avatar {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  object-fit: cover;
}

.emp-details {
  display: flex;
  flex-direction: column;
}
</style>
