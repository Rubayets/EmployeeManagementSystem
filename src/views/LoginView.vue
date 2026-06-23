<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { store } from '../store'

const router = useRouter()
const username = ref('')
const password = ref('')
const selectedDepartment = ref('')
const portalType = ref('employee') // 'employee' or 'hr'

const handleLogin = () => {
  if (!username.value || !password.value) return
  if (portalType.value === 'employee' && !selectedDepartment.value) return
  
  const role = portalType.value === 'hr' ? 'HR Authority' : 'Employee'
  
  // Perform dummy login
  store.login(username.value, role, selectedDepartment.value)
  
  // Redirect to dashboard
  router.push('/')
}
</script>

<template>
  <div class="login-container">
    <div class="login-card glass-card animate-fade-in" :class="portalType">
      <div class="portal-toggle">
        <button 
          class="toggle-btn" 
          :class="{ active: portalType === 'employee' }"
          @click="portalType = 'employee'"
        >
          Employee Portal
        </button>
        <button 
          class="toggle-btn" 
          :class="{ active: portalType === 'hr' }"
          @click="portalType = 'hr'"
        >
          HR / Admin Portal
        </button>
      </div>

      <div class="login-header">
        <div class="logo-icon"></div>
        <h2>{{ portalType === 'hr' ? 'HR Authority Login' : 'Employee Login' }}</h2>
        <p>Access your {{ portalType === 'hr' ? 'management dashboard' : 'workspace and resources' }}</p>
      </div>

      <form @submit.prevent="handleLogin" class="login-form">
        <div class="form-group">
          <label for="username">Username or Email</label>
          <div class="input-group">
            <input 
              id="username"
              type="text" 
              class="input-control" 
              :placeholder="portalType === 'hr' ? 'admin@company.com' : 'employee@company.com'" 
              v-model="username"
              required
            />
          </div>
        </div>
        
        <div class="form-group" v-if="portalType === 'employee'">
          <label for="department">Department</label>
          <div class="input-group">
            <select id="department" class="input-control" v-model="selectedDepartment" required>
              <option value="" disabled>Select your department</option>
              <option v-for="dept in store.departments" :key="dept.id" :value="dept.name">{{ dept.name }}</option>
            </select>
          </div>
        </div>

        <div class="form-group">
          <label for="password">Password</label>
          <div class="input-group">
            <input 
              id="password"
              type="password" 
              class="input-control" 
              placeholder="••••••••" 
              v-model="password"
              required
            />
          </div>
        </div>

        <button type="submit" class="btn btn-primary login-btn">
          {{ portalType === 'hr' ? 'Secure Login' : 'Sign In' }}
        </button>
      </form>
    </div>
  </div>
</template>

<style scoped>
.login-container {
  width: 100vw;
  height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background-image: 
    radial-gradient(at 0% 0%, rgba(99, 102, 241, 0.15) 0px, transparent 50%),
    radial-gradient(at 100% 100%, rgba(6, 182, 212, 0.1) 0px, transparent 50%);
  background-color: var(--bg-primary);
  transition: all 0.5s ease;
}

.login-card {
  width: 100%;
  max-width: 440px;
  padding: 2.5rem;
  display: flex;
  flex-direction: column;
  gap: 2rem;
  position: relative;
  overflow: hidden;
}

/* Subtle theme shift based on portal */
.login-card.hr {
  border-top: 4px solid var(--success);
}

.login-card.employee {
  border-top: 4px solid var(--accent-primary);
}

.portal-toggle {
  display: flex;
  background: rgba(0, 0, 0, 0.2);
  border-radius: var(--radius-md);
  padding: 0.25rem;
  margin-bottom: 0.5rem;
}

.toggle-btn {
  flex: 1;
  background: transparent;
  border: none;
  color: var(--text-muted);
  padding: 0.6rem;
  border-radius: var(--radius-sm);
  font-weight: 600;
  font-size: 0.825rem;
  cursor: pointer;
  transition: var(--transition);
}

.toggle-btn:hover {
  color: var(--text-primary);
}

.toggle-btn.active {
  background: var(--bg-tertiary);
  color: var(--text-primary);
  box-shadow: var(--shadow-sm);
}

.login-header {
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.5rem;
}

.logo-icon {
  width: 48px;
  height: 48px;
  background: linear-gradient(135deg, var(--accent-primary), var(--accent-hover));
  border-radius: 12px;
  box-shadow: var(--shadow-glow);
  margin-bottom: 0.5rem;
  transition: var(--transition);
}

.hr .logo-icon {
  background: linear-gradient(135deg, var(--success), #059669);
  box-shadow: 0 0 20px rgba(16, 185, 129, 0.3);
}

.login-header h2 {
  font-size: 1.5rem;
  font-weight: 700;
  color: var(--text-primary);
  letter-spacing: -0.02em;
}

.login-header p {
  color: var(--text-muted);
  font-size: 0.875rem;
}

.login-form {
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.form-group label {
  font-size: 0.825rem;
  font-weight: 600;
  color: var(--text-secondary);
}

.login-btn {
  margin-top: 1rem;
  width: 100%;
  padding: 0.75rem;
  transition: var(--transition);
}

.hr .login-btn {
  background: linear-gradient(135deg, var(--success), #059669);
  box-shadow: 0 4px 20px 0 rgba(16, 185, 129, 0.3);
}

.hr .login-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 6px 25px rgba(16, 185, 129, 0.45);
}
</style>
