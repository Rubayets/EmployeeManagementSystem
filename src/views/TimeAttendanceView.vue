<script setup>
import { store } from '../store'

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
        <button 
          class="btn" 
          :class="store.userClockedIn ? 'btn-danger' : 'btn-primary'"
          @click="store.toggleClock()"
        >
          ⏱️ {{ store.userClockedIn ? 'Clock Out' : 'Clock In' }}
        </button>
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
            </tr>
          </thead>
          <tbody>
            <tr v-for="log in store.attendanceLogs" :key="log.id">
              <td class="font-medium text-white">{{ log.name }}</td>
              <td>{{ log.role }}</td>
              <td>{{ log.date }}</td>
              <td :class="{'text-muted': log.checkIn === '--'}">{{ log.checkIn }}</td>
              <td :class="{'text-muted': log.checkOut === '--'}">{{ log.checkOut }}</td>
              <td>
                <span class="badge" :class="getStatusBadge(log.status)">{{ log.status }}</span>
              </td>
            </tr>
            <tr v-if="store.attendanceLogs.length === 0">
              <td colspan="6" class="text-center text-muted">No attendance logs available.</td>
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

.font-medium {
  font-weight: 500;
}

.text-white {
  color: var(--text-primary);
}

.text-muted {
  color: var(--text-muted);
}

.text-center {
  text-align: center;
}
</style>
