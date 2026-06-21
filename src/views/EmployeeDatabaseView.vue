<script setup>
const employees = [
  { id: 'EMP001', name: 'Sarah Jenkins', role: 'Senior Frontend Developer', department: 'Engineering', status: 'Active', avatar: 'https://ui-avatars.com/api/?name=Sarah+Jenkins&background=3b82f6&color=fff' },
  { id: 'EMP002', name: 'Michael Brown', role: 'Product Manager', department: 'Product', status: 'Active', avatar: 'https://ui-avatars.com/api/?name=Michael+Brown&background=10b981&color=fff' },
  { id: 'EMP003', name: 'David Wilson', role: 'UX Designer', department: 'Design', status: 'On Leave', avatar: 'https://ui-avatars.com/api/?name=David+Wilson&background=f59e0b&color=fff' },
  { id: 'EMP004', name: 'Emma Thomas', role: 'HR Specialist', department: 'Human Resources', status: 'Active', avatar: 'https://ui-avatars.com/api/?name=Emma+Thomas&background=8b5cf6&color=fff' },
  { id: 'EMP005', name: 'James Garcia', role: 'Backend Engineer', department: 'Engineering', status: 'Active', avatar: 'https://ui-avatars.com/api/?name=James+Garcia&background=ef4444&color=fff' },
  { id: 'EMP006', name: 'Linda Martinez', role: 'Marketing Director', department: 'Marketing', status: 'Active', avatar: 'https://ui-avatars.com/api/?name=Linda+Martinez&background=ec4899&color=fff' },
  { id: 'EMP007', name: 'William Anderson', role: 'Data Analyst', department: 'Data', status: 'Inactive', avatar: 'https://ui-avatars.com/api/?name=William+Anderson&background=6b7280&color=fff' }
]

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
      <button class="btn btn-primary">+ Add Employee</button>
    </header>

    <div class="glass-card animate-fade-in delay-100">
      <div class="table-controls">
        <div class="input-group search-filter">
          <span class="search-icon">🔍</span>
          <input type="text" class="input-control" placeholder="Search by name, role, or ID..." />
        </div>
        <select class="input-control filter-select">
          <option value="">All Departments</option>
          <option value="Engineering">Engineering</option>
          <option value="Product">Product</option>
          <option value="Design">Design</option>
          <option value="HR">Human Resources</option>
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
            <tr v-for="emp in employees" :key="emp.id">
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
                <div class="action-btns">
                  <button class="btn btn-secondary btn-sm">Profile</button>
                  <button class="btn btn-secondary btn-sm icon-btn">⋮</button>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      
      <div class="pagination">
        <span class="text-muted text-sm">Showing 1 to 7 of 7 entries</span>
        <div class="page-btns">
          <button class="btn btn-secondary btn-sm" disabled>Previous</button>
          <button class="btn btn-secondary btn-sm active-page">1</button>
          <button class="btn btn-secondary btn-sm" disabled>Next</button>
        </div>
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
  color: #fff;
}

.action-btns {
  display: flex;
  gap: 0.5rem;
}

.btn-sm {
  padding: 0.4rem 0.8rem;
  font-size: 0.75rem;
}

.icon-btn {
  padding: 0.4rem;
  width: 30px;
  display: flex;
  align-items: center;
  justify-content: center;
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

.page-btns {
  display: flex;
  gap: 0.25rem;
}

.active-page {
  background: var(--accent-primary);
  color: #fff;
  border-color: var(--accent-primary);
}
</style>
