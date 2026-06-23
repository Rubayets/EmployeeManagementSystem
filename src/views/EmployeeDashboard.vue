<script setup>
import { computed, ref, onMounted } from 'vue'
import { store } from '../store'

const latestNotice = computed(() => store.announcements[0])

const myTasks = computed(() => {
  if (store.currentUser?.department) {
    return store.tasks.filter(t => t.assignedTo === `Dept: ${store.currentUser.department}` && t.status !== 'Completed')
  }
  return store.tasks.filter(t => t.status !== 'Completed')
})

const mySalary = computed(() => {
  const currentEmployee = store.employees.find(e => e.name === store.currentUser?.name)
  if (!currentEmployee) return null
  return store.salaries.find(s => s.employeeId === currentEmployee.id)
})

// --- Calendar Logic ---
const currentDate = new Date()
const currentMonth = currentDate.getMonth()
const currentYear = currentDate.getFullYear()
const monthName = currentDate.toLocaleString('default', { month: 'long' })

const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate()
const firstDayOfMonth = new Date(currentYear, currentMonth, 1).getDay()

// Parse HH:MM AM/PM to decimal hours
const parseTime = (timeStr) => {
  if (!timeStr || timeStr === '--') return null
  const [time, modifier] = timeStr.split(' ')
  let [hours, minutes] = time.split(':').map(Number)
  if (hours === 12) hours = 0
  if (modifier === 'PM') hours += 12
  return hours + (minutes / 60)
}

const myAttendanceThisMonth = computed(() => {
  if (!store.currentUser) return []
  return store.attendanceLogs.filter(log => {
    if (log.name !== store.currentUser.name) return false
    const logDate = new Date(log.date)
    return logDate.getMonth() === currentMonth && logDate.getFullYear() === currentYear
  })
})

const calendarDays = computed(() => {
  const days = []
  // Empty padding for days before the 1st
  for (let i = 0; i < firstDayOfMonth; i++) {
    days.push({ empty: true })
  }
  
  for (let d = 1; d <= daysInMonth; d++) {
    const logForDay = myAttendanceThisMonth.value.find(log => {
      return new Date(log.date).getDate() === d
    })
    
    let hoursWorked = 0
    if (logForDay && logForDay.checkIn && logForDay.checkOut && logForDay.checkOut !== '--') {
      const start = parseTime(logForDay.checkIn)
      const end = parseTime(logForDay.checkOut)
      if (start !== null && end !== null && end > start) {
        hoursWorked = end - start
      }
    }
    
    days.push({
      empty: false,
      date: d,
      isToday: d === currentDate.getDate(),
      log: logForDay,
      hoursWorked
    })
  }
  return days
})

const totalHoursThisMonth = computed(() => {
  return calendarDays.value.reduce((total, day) => total + (day.hoursWorked || 0), 0).toFixed(1)
})
</script>

<template>
  <div class="employee-dashboard animate-fade-in">
    <header class="page-header">
      <div>
        <h1 class="page-title">Welcome, {{ store.currentUser?.name || 'Employee' }}</h1>
        <p class="page-subtitle">Your personal daily overview.</p>
      </div>
      <div class="header-actions">
        <button 
          class="btn clock-btn" 
          :class="store.userClockedIn ? 'btn-danger' : 'btn-success'"
          @click="store.toggleClock()"
        >
          ⏱️ {{ store.userClockedIn ? 'Clock Out Now' : 'Clock In for the Day' }}
        </button>
      </div>
    </header>

    <div class="dashboard-grid">
      <!-- Latest Notice -->
      <div class="glass-card section-card" v-if="latestNotice">
        <div class="card-header">
          <h3>📢 Latest Notice</h3>
          <span class="text-muted">{{ latestNotice.date }}</span>
        </div>
        <div class="notice-content">
          <h4>{{ latestNotice.title }}</h4>
          <p>{{ latestNotice.message }}</p>
        </div>
      </div>

      <!-- Pending Tasks -->
      <div class="glass-card section-card task-section">
        <div class="card-header">
          <h3>My Upcoming Tasks</h3>
          <router-link to="/tasks" class="btn btn-secondary btn-sm">View All</router-link>
        </div>
        <div class="task-list">
          <div v-for="task in myTasks.slice(0, 3)" :key="task.id" class="task-item">
            <div class="task-details">
              <h4>{{ task.title }}</h4>
              <p>Due: {{ task.dueDate }}</p>
            </div>
            <span class="badge" :class="task.priority === 'High' ? 'badge-danger' : 'badge-warning'">{{ task.priority }}</span>
          </div>
          <div v-if="myTasks.length === 0" class="no-data">
            You're all caught up on tasks!
          </div>
        </div>
      </div>

      <!-- Salary Quick View -->
      <div class="glass-card section-card salary-section">
        <div class="card-header">
          <h3>Compensation Overview</h3>
          <router-link to="/my-salary" class="btn btn-secondary btn-sm">Details</router-link>
        </div>
        <div v-if="mySalary" class="salary-overview">
          <div class="salary-stat">
            <span class="label">Annual Base</span>
            <span class="value">${{ mySalary.base.toLocaleString() }}</span>
          </div>
          <div class="salary-stat">
            <span class="label">Last Paid</span>
            <span class="value text-success">{{ mySalary.lastPaid }}</span>
          </div>
        </div>
        <div v-else class="no-data">
          Salary details not available.
        </div>
      </div>
      
      <!-- Personal Attendance Tracker -->
      <div class="glass-card section-card attendance-tracker full-width">
        <div class="card-header">
          <h3>Personal Attendance Tracker</h3>
          <div class="attendance-summary">
            <span class="month-label">{{ monthName }} {{ currentYear }}</span>
            <span class="total-hours badge badge-primary">{{ totalHoursThisMonth }} hrs total</span>
          </div>
        </div>
        
        <div class="calendar">
          <div class="cal-header">
            <div>Sun</div><div>Mon</div><div>Tue</div><div>Wed</div><div>Thu</div><div>Fri</div><div>Sat</div>
          </div>
          <div class="cal-grid">
            <div 
              v-for="(day, index) in calendarDays" 
              :key="index"
              class="cal-cell"
              :class="{ 'empty': day.empty, 'today': day.isToday, 'has-log': day.log }"
            >
              <template v-if="!day.empty">
                <span class="date-num">{{ day.date }}</span>
                <div v-if="day.log" class="log-info">
                  <div class="time in">In: {{ day.log.checkIn }}</div>
                  <div class="time out" v-if="day.log.checkOut !== '--'">Out: {{ day.log.checkOut }}</div>
                  <div class="hours" v-if="day.hoursWorked">{{ day.hoursWorked.toFixed(1) }}h</div>
                </div>
              </template>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.page-header { display: flex; justify-content: space-between; align-items: flex-end; margin-bottom: 2rem; }
.clock-btn { font-size: 1.1rem; padding: 0.75rem 1.5rem; font-weight: 600; box-shadow: 0 4px 15px rgba(0,0,0,0.1); }
.btn-success { background: #10b981; color: white; border: none; }
.btn-success:hover { background: #059669; }

.dashboard-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1.5rem;
}
@media (max-width: 768px) {
  .dashboard-grid { grid-template-columns: 1fr; }
}

.section-card {
  padding: 1.5rem;
  display: flex;
  flex-direction: column;
}

.full-width {
  grid-column: 1 / -1;
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1rem;
  border-bottom: 1px solid var(--border-color);
  padding-bottom: 0.5rem;
}

.card-header h3 { font-size: 1.1rem; font-weight: 600; margin: 0; color: var(--text-primary); }
.text-muted { color: var(--text-muted); font-size: 0.85rem; }

.notice-content h4 { margin: 0 0 0.5rem 0; color: var(--accent-primary); }
.notice-content p { margin: 0; color: var(--text-secondary); line-height: 1.5; font-size: 0.95rem; }

.task-list { display: flex; flex-direction: column; gap: 0.75rem; }
.task-item { display: flex; justify-content: space-between; align-items: center; padding: 0.75rem; background: rgba(0,0,0,0.1); border-radius: var(--radius-sm); }
.task-details h4 { margin: 0 0 0.25rem 0; font-size: 0.9rem; }
.task-details p { margin: 0; font-size: 0.8rem; color: var(--text-muted); }
.badge { padding: 0.2rem 0.5rem; border-radius: var(--radius-full); font-size: 0.7rem; font-weight: 600; }
.badge-danger { background: rgba(239,68,68,0.15); color: #ef4444; }
.badge-warning { background: rgba(245,158,11,0.15); color: #f59e0b; }
.badge-primary { background: rgba(99, 102, 241, 0.15); color: var(--accent-primary); font-size: 0.85rem; padding: 0.3rem 0.6rem;}

.salary-overview { display: flex; flex-direction: column; gap: 1rem; }
.salary-stat { display: flex; justify-content: space-between; align-items: center; font-size: 1.1rem; }
.salary-stat .label { color: var(--text-secondary); }
.salary-stat .value { font-family: monospace; font-weight: 600; color: var(--text-primary); }
.text-success { color: #10b981 !important; }

.no-data { padding: 1.5rem; text-align: center; color: var(--text-muted); }

/* Calendar Styles */
.attendance-summary {
  display: flex;
  align-items: center;
  gap: 1rem;
}

.month-label {
  font-weight: 600;
  color: var(--text-primary);
}

.calendar {
  margin-top: 1rem;
}

.cal-header {
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  text-align: center;
  font-weight: 600;
  color: var(--text-muted);
  margin-bottom: 0.5rem;
  font-size: 0.85rem;
  text-transform: uppercase;
}

.cal-grid {
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  gap: 0.5rem;
}

.cal-cell {
  background: rgba(0,0,0,0.05);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-sm);
  min-height: 80px;
  padding: 0.5rem;
  display: flex;
  flex-direction: column;
}
[data-theme='light'] .cal-cell {
  background: rgba(255,255,255,0.5);
}

.cal-cell.empty {
  background: transparent;
  border-color: transparent;
}

.cal-cell.today {
  border-color: var(--accent-primary);
  box-shadow: 0 0 10px rgba(99, 102, 241, 0.2);
}

.cal-cell.has-log {
  background: rgba(16, 185, 129, 0.05);
  border-color: rgba(16, 185, 129, 0.2);
}

.date-num {
  font-weight: 600;
  font-size: 0.9rem;
  color: var(--text-primary);
  margin-bottom: 0.5rem;
}

.today .date-num {
  color: var(--accent-primary);
}

.log-info {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
  font-size: 0.75rem;
}

.log-info .time {
  color: var(--text-secondary);
}

.log-info .hours {
  margin-top: auto;
  align-self: flex-end;
  font-weight: 600;
  color: #10b981;
  background: rgba(16, 185, 129, 0.1);
  padding: 0.1rem 0.4rem;
  border-radius: 4px;
}
</style>
