<script setup>
import StatCard from '../components/StatCard.vue'

const stats = [
  { id: 1, title: 'Total Employees', value: '1,245', icon: '👥', trend: '+12% this month', trendType: 'positive' },
  { id: 2, title: 'Departments', value: '14', icon: '🏢', trend: 'Stable', trendType: 'neutral' },
  { id: 3, title: 'Ongoing Tasks', value: '342', icon: '📋', trend: '+5% this week', trendType: 'positive' },
  { id: 4, title: 'Weekly Target', value: '85%', icon: '🎯', trend: '-2% vs last week', trendType: 'negative' }
]

const recentActivities = [
  { id: 1, user: 'Sarah Jenkins', action: 'completed training module', time: '10 mins ago', type: 'training' },
  { id: 2, user: 'Engineering Team', action: 'submitted weekly report', time: '1 hour ago', type: 'report' },
  { id: 3, user: 'Michael Brown', action: 'clocked in late', time: '3 hours ago', type: 'attendance' }
]
</script>

<template>
  <div class="dashboard animate-fade-in">
    <header class="page-header">
      <div>
        <h1 class="page-title">Dashboard</h1>
        <p class="page-subtitle">Welcome back! Here's what's happening today.</p>
      </div>
      <button class="btn btn-primary">Generate Report</button>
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
          <!-- Dummy Chart Visualization -->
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
          <button class="btn btn-secondary btn-sm">View All</button>
        </div>
        <div class="activity-list">
          <div v-for="act in recentActivities" :key="act.id" class="activity-item">
            <div class="activity-icon" :class="act.type"></div>
            <div class="activity-details">
              <p><strong>{{ act.user }}</strong> {{ act.action }}</p>
              <span class="time">{{ act.time }}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.stats-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: 1.5rem;
  margin-bottom: 2rem;
}

.dashboard-content {
  display: grid;
  grid-template-columns: 2fr 1fr;
  gap: 1.5rem;
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1.5rem;
}

.card-header h3 {
  font-size: 1.125rem;
  font-weight: 600;
  color: #fff;
}

.select-sm {
  width: auto;
  padding: 0.25rem 0.75rem;
  font-size: 0.875rem;
}

.btn-sm {
  padding: 0.25rem 0.75rem;
  font-size: 0.75rem;
}

.placeholder-chart {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  height: 250px;
  gap: 1rem;
  padding: 1rem 0;
}

.bar {
  flex: 1;
  background: linear-gradient(to top, var(--accent-glow), var(--accent-primary));
  border-radius: 4px 4px 0 0;
  transition: var(--transition);
}

.bar:hover {
  background: linear-gradient(to top, var(--accent-primary), var(--accent-hover));
  transform: scaleY(1.02);
}

.activity-list {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.activity-item {
  display: flex;
  gap: 1rem;
}

.activity-icon {
  width: 10px;
  height: 10px;
  border-radius: 50%;
  margin-top: 5px;
}
.activity-icon.training { background: var(--accent-primary); box-shadow: 0 0 10px var(--accent-glow); }
.activity-icon.report { background: var(--success); }
.activity-icon.attendance { background: var(--warning); }

.activity-details p {
  font-size: 0.875rem;
  margin-bottom: 0.25rem;
}

.activity-details .time {
  font-size: 0.75rem;
  color: var(--text-muted);
}
</style>
