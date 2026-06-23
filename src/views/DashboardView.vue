<script setup>
import { computed } from 'vue'
import { store } from '../store'
import HrDashboard from './HrDashboard.vue'
import EmployeeDashboard from './EmployeeDashboard.vue'

const isHr = computed(() => store.currentUser?.role === 'HR Authority')
</script>

<template>
  <HrDashboard v-if="isHr" />
  <EmployeeDashboard v-else />
</template>
