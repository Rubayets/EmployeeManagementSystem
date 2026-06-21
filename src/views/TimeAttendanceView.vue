<script setup>
const attendanceLogs = [
  { id: 1, name: 'Alice Cooper', role: 'Software Engineer', date: 'Oct 24, 2023', checkIn: '08:55 AM', checkOut: '05:05 PM', status: 'On Time' },
  { id: 2, name: 'Bob Smith', role: 'Designer', date: 'Oct 24, 2023', checkIn: '09:15 AM', checkOut: '06:00 PM', status: 'Late' },
  { id: 3, name: 'Charlie Davis', role: 'Marketing', date: 'Oct 24, 2023', checkIn: '08:50 AM', checkOut: '05:15 PM', status: 'On Time' },
  { id: 4, name: 'Diana Prince', role: 'HR Manager', date: 'Oct 24, 2023', checkIn: '--', checkOut: '--', status: 'Absent' },
  { id: 5, name: 'Evan Wright', role: 'QA Tester', date: 'Oct 24, 2023', checkIn: '09:02 AM', checkOut: '05:00 PM', status: 'On Time' }
]

const getStatusBadge = (status) => {
  if (status === 'On Time') return 'badge-success'
  if (status === 'Late') return 'badge-warning'
  if (status === 'Absent') return 'badge-danger'
  return 'badge-accent'
}
</script>

<template>
  <div class="time-attendance animate-fade-in">
    <header class="page-header">
      <div>
        <h1 class="page-title">Time & Attendance</h1>
        <p class="page-subtitle">Track employee hours, check-ins, and absences.</p>
      </div>
      <div class="header-actions">
        <input type="date" class="input-control date-picker" value="2023-10-24" />
        <button class="btn btn-primary">Export Logs</button>
      </div>
    </header>

    <div class="glass-card animate-fade-in delay-100">
      <div class="data-table-container">
        <table class="data-table">
          <thead>
            <tr>
              <th>Employee Name</th>
              <th>Role</th>
              <th>Date</th>
              <th>Check In</th>
              <th>Check Out</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="log in attendanceLogs" :key="log.id">
              <td class="font-medium text-white">{{ log.name }}</td>
              <td>{{ log.role }}</td>
              <td>{{ log.date }}</td>
              <td :class="{'text-muted': log.checkIn === '--'}">{{ log.checkIn }}</td>
              <td :class="{'text-muted': log.checkOut === '--'}">{{ log.checkOut }}</td>
              <td>
                <span class="badge" :class="getStatusBadge(log.status)">{{ log.status }}</span>
              </td>
              <td>
                <button class="btn btn-secondary btn-sm">Edit</button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>

<style scoped>
.header-actions {
  display: flex;
  gap: 1rem;
}

.date-picker {
  width: auto;
  color-scheme: dark;
}

.font-medium {
  font-weight: 500;
}

.text-white {
  color: #fff;
}

.text-muted {
  color: var(--text-muted);
}

.btn-sm {
  padding: 0.4rem 0.8rem;
  font-size: 0.75rem;
}
</style>
