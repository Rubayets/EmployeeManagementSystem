<script setup>
defineProps({
  title: String,
  value: [String, Number],
  icon: String,
  trend: String,
  trendType: {
    type: String,
    default: 'positive' // positive, negative, neutral
  }
})
</script>

<template>
  <div class="glass-card stat-card">
    <div class="stat-header">
      <h3 class="stat-title">{{ title }}</h3>
      <div class="stat-icon">{{ icon }}</div>
    </div>
    <div class="stat-value">{{ value }}</div>
    <div class="stat-trend" :class="trendType" v-if="trend">
      <span class="trend-icon" v-if="trendType === 'positive'">↑</span>
      <span class="trend-icon" v-if="trendType === 'negative'">↓</span>
      {{ trend }}
    </div>
  </div>
</template>

<style scoped>
.stat-card {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.stat-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.stat-title {
  color: var(--text-secondary);
  font-size: 0.875rem;
  font-weight: 500;
}

.stat-icon {
  width: 40px;
  height: 40px;
  background: var(--glass-bg);
  border-radius: var(--radius-md);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.25rem;
  color: var(--accent-primary);
}

.stat-value {
  font-size: 2rem;
  font-weight: 700;
  color: var(--text-primary);
}

.stat-trend {
  font-size: 0.75rem;
  font-weight: 600;
  display: flex;
  align-items: center;
  gap: 0.25rem;
}

.positive { color: var(--success); }
.negative { color: var(--danger); }
.neutral { color: var(--text-muted); }
</style>
