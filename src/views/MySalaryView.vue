<script setup>
import { computed } from 'vue'
import { store } from '../store'

const formatCurrency = (amount) => {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(amount)
}

// Find employee id based on current user name
const currentEmployee = computed(() => {
  return store.employees.find(e => e.name === store.currentUser?.name)
})

const mySalary = computed(() => {
  if (!currentEmployee.value) return { base: 0, bonus: 0, deductions: 0 }
  return store.salaries.find(s => s.employeeId === currentEmployee.value.id) || { base: 0, bonus: 0, deductions: 0 }
})

const myPayslips = computed(() => {
  if (!currentEmployee.value) return []
  return store.payslips.filter(p => p.employeeId === currentEmployee.value.id)
})
</script>

<template>
  <div class="my-salary-view animate-fade-in">
    <header class="page-header">
      <div>
        <h1 class="page-title">My Salary</h1>
        <p class="page-subtitle">View your compensation breakdown and past payslips.</p>
      </div>
    </header>

    <div class="dashboard-grid">
      <!-- Compensation Overview -->
      <div class="glass-card section-card">
        <h3>Current Annual Compensation</h3>
        <div class="salary-breakdown">
          <div class="breakdown-item">
            <span class="label">Base Salary</span>
            <span class="value">{{ formatCurrency(mySalary.base) }}</span>
          </div>
          <div class="breakdown-item">
            <span class="label">Bonus</span>
            <span class="value text-success">+ {{ formatCurrency(mySalary.bonus) }}</span>
          </div>
          <div class="breakdown-item">
            <span class="label">Deductions</span>
            <span class="value text-danger">- {{ formatCurrency(mySalary.deductions) }}</span>
          </div>
          <div class="breakdown-divider"></div>
          <div class="breakdown-item net-total">
            <span class="label">Total Net Pay (Yr)</span>
            <span class="value">{{ formatCurrency(mySalary.base + mySalary.bonus - mySalary.deductions) }}</span>
          </div>
          <div class="breakdown-item monthly-estimate">
            <span class="label">Est. Net Monthly</span>
            <span class="value">{{ formatCurrency((mySalary.base + mySalary.bonus - mySalary.deductions) / 12) }}</span>
          </div>
        </div>
      </div>

      <!-- Payslips -->
      <div class="glass-card section-card">
        <h3>Recent Payslips</h3>
        <div class="payslips-list">
          <div v-if="myPayslips.length === 0" class="no-data">
            No payslips available yet.
          </div>
          <div v-for="payslip in myPayslips" :key="payslip.id" class="payslip-card">
            <div class="payslip-info">
              <div class="payslip-icon">📄</div>
              <div>
                <h4>{{ payslip.month }} {{ payslip.year }}</h4>
                <p>Status: <span class="text-success">{{ payslip.status }}</span></p>
              </div>
            </div>
            <div class="payslip-amount">
              <h4>{{ formatCurrency(payslip.net) }}</h4>
              <button class="btn btn-secondary btn-sm">Download</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.page-header {
  margin-bottom: 2rem;
}

.dashboard-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 2rem;
}

.section-card {
  padding: 1.5rem;
}

.section-card h3 {
  margin-top: 0;
  margin-bottom: 1.5rem;
  color: var(--text-primary);
  font-weight: 600;
  border-bottom: 1px solid var(--border-color);
  padding-bottom: 0.5rem;
}

.salary-breakdown {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.breakdown-item {
  display: flex;
  justify-content: space-between;
  font-size: 1.1rem;
}

.breakdown-item .label {
  color: var(--text-secondary);
}

.breakdown-item .value {
  font-family: monospace;
  font-weight: 500;
}

.breakdown-divider {
  height: 1px;
  background: var(--border-color);
  margin: 0.5rem 0;
}

.net-total {
  font-size: 1.25rem;
  font-weight: 700;
  color: var(--text-primary);
}

.monthly-estimate {
  font-size: 1rem;
  color: var(--accent-primary);
  font-weight: 600;
  background: rgba(99, 102, 241, 0.1);
  padding: 0.5rem 1rem;
  border-radius: var(--radius-md);
  margin-top: 0.5rem;
}

.text-success { color: #10b981; }
.text-danger { color: #ef4444; }

.payslips-list {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.payslip-card {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1rem;
  background: rgba(255, 255, 255, 0.03);
  border-radius: var(--radius-md);
  border: 1px solid var(--border-color);
}

.payslip-info {
  display: flex;
  align-items: center;
  gap: 1rem;
}

.payslip-icon {
  font-size: 2rem;
}

.payslip-info h4 {
  margin: 0 0 0.25rem 0;
}
.payslip-info p {
  margin: 0;
  font-size: 0.85rem;
  color: var(--text-muted);
}

.payslip-amount {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 0.5rem;
}
.payslip-amount h4 {
  margin: 0;
  font-family: monospace;
  font-size: 1.1rem;
  color: var(--text-primary);
}

.no-data {
  color: var(--text-muted);
  text-align: center;
  padding: 2rem;
}
</style>
