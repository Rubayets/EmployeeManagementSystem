<script setup>
import { computed } from 'vue'
import { store } from '../store'
import StatCard from '../components/StatCard.vue'

const totalEmployees = computed(() => store.employees.length)
const totalOngoingTasks = store.tasks.filter(t => t.status !== 'Completed').length
const weeklyTarget = '85%'

const uniqueDepartments = computed(() => {
  const depts = store.employees.map(e => e.department)
  return new Set(depts).size
})

const stats = computed(() => [
  { id: 1, title: 'Total Employees', value: totalEmployees.value, icon: '👥', trend: '+12% this month', trendType: 'positive' },
  { id: 2, title: 'Departments', value: uniqueDepartments.value, icon: '🏢', trend: 'Stable', trendType: 'neutral' },
  { id: 3, title: 'Ongoing Tasks', value: totalOngoingTasks, icon: '📋', trend: '+5% this week', trendType: 'positive' },
  { id: 4, title: 'Weekly Target', value: weeklyTarget, icon: '🎯', trend: '-2% vs last week', trendType: 'negative' }
])

const recentActivities = computed(() => {
  const list = []
  
  // Add clock events
  store.attendanceLogs.slice(0, 3).forEach((log, index) => {
    if (log.checkIn && log.checkIn !== '--') {
      list.push({
        id: `att-in-${index}`,
        user: log.name,
        action: `clocked in at ${log.checkIn} (${log.status})`,
        time: log.date,
        type: 'attendance'
      })
    }
  })

  // Add dummy learning logs
  store.materials.slice(0, 2).forEach((mat, index) => {
    list.push({
      id: `learn-${index}`,
      user: mat.author,
      action: `uploaded resource: "${mat.title}"`,
      time: mat.date,
      type: 'training'
    })
  })

  return list.slice(0, 5)
})
</script>

<template>
  <div class="hr-dashboard animate-fade-in">
    <header class="page-header">
      <div>
        <h1 class="page-title">HR Overview</h1>
        <p class="page-subtitle">High-level analytics and recent company activity.</p>
      </div>
      <div class="header-actions">
        <router-link to="/departments" class="btn btn-primary">Manage Departments</router-link>
      </div>
    </header>

    <div class="stats-grid">
      <StatCard 
        v-for="(stat, index) in stats" 
        :key="stat.id" 
        v-bind="stat" 
        class="animate-fade-in"
        :style="`animation-delay: ${index * 100}ms`"
      />
    </div>

    <div class="dashboard-content">
      <div class="glass-card chart-section delay-200 animate-fade-in">
        <div class="card-header">
          <h3>Employee Growth</h3>
          <select class="input-control select-sm">
            <option>This Year</option>
            <option>Last Year</option>
          </select>
        </div>
        <div class="placeholder-chart">
          <div class="bar" style="height: 40%"></div>
          <div class="bar" style="height: 55%"></div>
          <div class="bar" style="height: 45%"></div>
          <div class="bar" style="height: 70%"></div>
          <div class="bar" style="height: 60%"></div>
          <div class="bar" style="height: 85%"></div>
          <div class="bar" style="height: 100%"></div>
        </div>
      </div>

      <div class="glass-card activity-section delay-300 animate-fade-in">
        <div class="card-header">
          <h3>Recent Activity</h3>
          <router-link to="/time-attendance" class="btn btn-secondary btn-sm">View Logs</router-link>
        </div>
        <div class="activity-list">
          <div v-for="act in recentActivities" :key="act.id" class="activity-item">
            <div class="activity-icon" :class="act.type"></div>
            <div class="activity-details">
              <p><strong>{{ act.user }}</strong> {{ act.action }}</p>
              <span class="time">{{ act.time }}</span>
            </div>
          </div>
          <div v-if="recentActivities.length === 0" class="no-activity">
            No recent activity
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.stats-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 1.5rem; margin-bottom: 2rem; }
.dashboard-content { display: grid; grid-template-columns: 2fr 1fr; gap: 1.5rem; }
@media (max-width: 1024px) { .dashboard-content { grid-template-columns: 1fr; } }
.card-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 1.5rem; }
.card-header h3 { font-size: 1.125rem; font-weight: 600; color: var(--text-primary); }
.select-sm { width: auto; padding: 0.25rem 0.75rem; font-size: 0.875rem; }
.btn-sm { padding: 0.25rem 0.75rem; font-size: 0.75rem; text-decoration: none; }
.placeholder-chart { display: flex; align-items: flex-end; justify-content: space-between; height: 250px; gap: 1rem; padding: 1rem 0; }
.bar { flex: 1; background: linear-gradient(to top, var(--accent-glow), var(--accent-primary)); border-radius: 4px 4px 0 0; transition: var(--transition); }
.bar:hover { background: linear-gradient(to top, var(--accent-primary), var(--accent-cyan)); transform: scaleY(1.02); }
.activity-list { display: flex; flex-direction: column; gap: 1.5rem; }
.activity-item { display: flex; gap: 1rem; }
.activity-icon { width: 8px; height: 8px; border-radius: 50%; margin-top: 8px; flex-shrink: 0; }
.activity-icon.training { background: var(--accent-primary); box-shadow: 0 0 10px var(--accent-glow); }
.activity-icon.report { background: var(--success); }
.activity-icon.attendance { background: var(--warning); }
.activity-details p { font-size: 0.875rem; margin-bottom: 0.25rem; line-height: 1.4; }
.activity-details .time { font-size: 0.75rem; color: var(--text-muted); }
.no-activity { text-align: center; color: var(--text-muted); font-size: 0.875rem; padding: 1.5rem 0; }
.page-header { display: flex; justify-content: space-between; align-items: flex-end; margin-bottom: 2rem; }
</style>
