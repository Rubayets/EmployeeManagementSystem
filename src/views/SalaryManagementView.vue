<script setup>
import { ref, computed } from 'vue'
import { store } from '../store'

const showEditModal = ref(false)
const selectedEmployee = ref(null)

const editData = ref({
  base: 0,
  bonus: 0,
  deductions: 0
})

const employeesWithSalaries = computed(() => {
  return store.employees.map(emp => {
    const salary = store.salaries.find(s => s.employeeId === emp.id)
    return {
      ...emp,
      salary: salary || { base: 0, bonus: 0, deductions: 0, lastPaid: 'Never' }
    }
  })
})

const formatCurrency = (amount) => {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(amount)
}

const openEditModal = (emp) => {
  selectedEmployee.value = emp
  editData.value = {
    base: emp.salary.base,
    bonus: emp.salary.bonus,
    deductions: emp.salary.deductions
  }
  showEditModal.value = true
}

const saveSalary = () => {
  store.updateSalary(selectedEmployee.value.id, {
    base: parseFloat(editData.value.base),
    bonus: parseFloat(editData.value.bonus),
    deductions: parseFloat(editData.value.deductions)
  })
  showEditModal.value = false
}

const handleProcessPayroll = () => {
  store.generatePayslips()
  alert('Payroll has been processed successfully for the current month!')
}
</script>

<template>
  <div class="salary-view animate-fade-in">
    <header class="page-header">
      <div>
        <h1 class="page-title">Salary Management</h1>
        <p class="page-subtitle">Manage employee compensation and process payroll.</p>
      </div>
      <div class="header-actions">
        <button class="btn btn-primary" @click="handleProcessPayroll">💸 Process Payroll</button>
      </div>
    </header>

    <div class="glass-card table-container">
      <table class="data-table">
        <thead>
          <tr>
            <th>Employee</th>
            <th>Role / Dept</th>
            <th>Base Salary (Yr)</th>
            <th>Bonus (Yr)</th>
            <th>Deductions (Yr)</th>
            <th>Net Monthly</th>
            <th>Last Paid</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="emp in employeesWithSalaries" :key="emp.id">
            <td class="user-cell">
              <img :src="emp.avatar" :alt="emp.name" class="avatar-sm" />
              <span>{{ emp.name }}</span>
            </td>
            <td>
              <div style="display: flex; flex-direction: column;">
                <span>{{ emp.role }}</span>
                <span style="font-size: 0.75rem; color: var(--text-muted)">{{ emp.department }}</span>
              </div>
            </td>
            <td class="salary-value">{{ formatCurrency(emp.salary.base) }}</td>
            <td class="salary-value text-success">{{ formatCurrency(emp.salary.bonus) }}</td>
            <td class="salary-value text-danger">{{ formatCurrency(emp.salary.deductions) }}</td>
            <td class="salary-value net-pay">
              {{ formatCurrency((emp.salary.base + emp.salary.bonus - emp.salary.deductions) / 12) }}
            </td>
            <td>
              <span class="badge" :class="emp.salary.lastPaid === 'Never' ? 'badge-danger' : 'badge-success'">
                {{ emp.salary.lastPaid }}
              </span>
            </td>
            <td>
              <button class="btn btn-secondary btn-sm" @click="openEditModal(emp)">Edit</button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <!-- Edit Modal -->
    <div class="modal-overlay" v-if="showEditModal" @click.self="showEditModal = false">
      <div class="glass-card modal-content">
        <div class="modal-header">
          <h3>Edit Salary: {{ selectedEmployee?.name }}</h3>
          <button class="modal-close" @click="showEditModal = false">×</button>
        </div>
        <form @submit.prevent="saveSalary">
          <div class="modal-body">
            <div class="form-group">
              <label for="base-salary">Base Salary (Annual)</label>
              <div class="input-group">
                <span class="currency-prefix">$</span>
                <input id="base-salary" type="number" class="input-control" v-model="editData.base" required />
              </div>
            </div>
            <div class="form-group">
              <label for="bonus">Annual Bonus</label>
              <div class="input-group">
                <span class="currency-prefix">$</span>
                <input id="bonus" type="number" class="input-control" v-model="editData.bonus" required />
              </div>
            </div>
            <div class="form-group">
              <label for="deductions">Annual Deductions</label>
              <div class="input-group">
                <span class="currency-prefix">$</span>
                <input id="deductions" type="number" class="input-control" v-model="editData.deductions" required />
              </div>
            </div>
          </div>
          <div class="modal-footer">
            <button type="button" class="btn btn-secondary" @click="showEditModal = false">Cancel</button>
            <button type="submit" class="btn btn-primary">Save Changes</button>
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

.table-container {
  overflow-x: auto;
}

.data-table {
  width: 100%;
  border-collapse: collapse;
}

.data-table th,
.data-table td {
  padding: 1rem;
  text-align: left;
  border-bottom: 1px solid var(--border-color);
}

.data-table th {
  font-weight: 600;
  color: var(--text-muted);
  text-transform: uppercase;
  font-size: 0.75rem;
  letter-spacing: 0.05em;
}

.user-cell {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  font-weight: 500;
}

.avatar-sm {
  width: 32px;
  height: 32px;
  border-radius: 50%;
}

.salary-value {
  font-family: monospace;
  font-size: 1rem;
}

.net-pay {
  font-weight: 700;
  color: var(--accent-primary);
}

.text-success { color: #10b981; }
.text-danger { color: #ef4444; }

.badge {
  padding: 0.25rem 0.6rem;
  border-radius: var(--radius-full);
  font-size: 0.75rem;
  font-weight: 600;
}
.badge-success { background: rgba(16, 185, 129, 0.15); color: #10b981; }
.badge-danger { background: rgba(239, 68, 68, 0.15); color: #ef4444; }

.currency-prefix {
  position: absolute;
  left: 1rem;
  color: var(--text-muted);
  font-weight: bold;
}
.input-control {
  padding-left: 2rem;
}
</style>
