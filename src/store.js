import { reactive } from 'vue'

export const store = reactive({
  // Auth State
  currentUser: null,
  
  login(username, role, department = null) {
    this.currentUser = {
      name: username || 'User',
      role: role, // 'Employee' or 'HR Authority'
      department: department,
      avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(username || 'User')}&background=3b82f6&color=fff`
    }
  },
  
  logout() {
    this.currentUser = null
    this.userClockedIn = false
    this.clockInTime = null
  },

  // Employee Database State
  employees: [
    { id: 'EMP001', name: 'Sarah Jenkins', role: 'Senior Frontend Developer', department: 'Engineering', status: 'Active', avatar: 'https://ui-avatars.com/api/?name=Sarah+Jenkins&background=3b82f6&color=fff', phone: '(555) 123-4567', address: '123 Tech Lane, Innovation City' },
    { id: 'EMP002', name: 'Michael Brown', role: 'Product Manager', department: 'Product', status: 'Active', avatar: 'https://ui-avatars.com/api/?name=Michael+Brown&background=10b981&color=fff', phone: '(555) 987-6543', address: '456 Product Avenue, Startup Town' },
    { id: 'EMP003', name: 'David Wilson', role: 'UX Designer', department: 'Design', status: 'On Leave', avatar: 'https://ui-avatars.com/api/?name=David+Wilson&background=f59e0b&color=fff', phone: '(555) 456-7890', address: '789 Design Blvd, Creative Sector' },
    { id: 'EMP004', name: 'Emma Thomas', role: 'HR Specialist', department: 'Human Resources', status: 'Active', avatar: 'https://ui-avatars.com/api/?name=Emma+Thomas&background=8b5cf6&color=fff', phone: '(555) 234-5678', address: '101 HR Street, People City' },
    { id: 'EMP005', name: 'James Garcia', role: 'Backend Engineer', department: 'Engineering', status: 'Active', avatar: 'https://ui-avatars.com/api/?name=James+Garcia&background=ef4444&color=fff', phone: '(555) 345-6789', address: '202 Server Road, Tech Park' },
    { id: 'EMP006', name: 'Linda Martinez', role: 'Marketing Director', department: 'Marketing', status: 'Active', avatar: 'https://ui-avatars.com/api/?name=Linda+Martinez&background=ec4899&color=fff', phone: '(555) 456-7891', address: '303 Marketing Way, Ad City' },
    { id: 'EMP007', name: 'William Anderson', role: 'Data Analyst', department: 'Data', status: 'Inactive', avatar: 'https://ui-avatars.com/api/?name=William+Anderson&background=6b7280&color=fff', phone: '(555) 567-8901', address: '404 Data Drive, Analytics Park' }
  ],
  
  // Attendance Logs State
  attendanceLogs: [
    { id: 1, name: 'Alice Cooper', role: 'Software Engineer', date: 'Jun 22, 2026', checkIn: '08:55 AM', checkOut: '05:05 PM', status: 'On Time' },
    { id: 2, name: 'Bob Smith', role: 'Designer', date: 'Jun 22, 2026', checkIn: '09:15 AM', checkOut: '06:00 PM', status: 'Late' },
    { id: 3, name: 'Charlie Davis', role: 'Marketing', date: 'Jun 22, 2026', checkIn: '08:50 AM', checkOut: '05:15 PM', status: 'On Time' },
    { id: 4, name: 'Diana Prince', role: 'HR Manager', date: 'Jun 22, 2026', checkIn: '--', checkOut: '--', status: 'Absent' },
    { id: 5, name: 'Evan Wright', role: 'QA Tester', date: 'Jun 22, 2026', checkIn: '09:02 AM', checkOut: '05:00 PM', status: 'On Time' }
  ],

  // Learning Materials State
  materials: [
    { id: 1, title: 'Onboarding Guidelines 2026', type: 'pdf', size: '2.4 MB', author: 'HR Department', date: 'Jun 10, 2026', icon: '📄' },
    { id: 2, title: 'Cybersecurity Best Practices', type: 'video', size: '145 MB', author: 'IT Support', date: 'May 28, 2026', icon: '🎥' },
    { id: 3, title: 'Company Culture & Values', type: 'video', size: '210 MB', author: 'CEO Office', date: 'Apr 15, 2026', icon: '🎥' },
    { id: 4, title: 'Q2 Health & Safety Manual', type: 'pdf', size: '4.1 MB', author: 'HR Department', date: 'Mar 22, 2026', icon: '📄' },
    { id: 5, title: 'Leadership Training Seminar', type: 'video', size: '540 MB', author: 'External Coach', date: 'Feb 05, 2026', icon: '🎥' }
  ],

  // Tasks State
  tasks: [
    { id: 1, title: 'Complete Onboarding Course', description: 'Watch the introductory videos and read the security manual.', dueDate: 'Jun 25, 2026', status: 'In Progress', priority: 'High', assignedTo: 'Employee' },
    { id: 2, title: 'Update Profile Information', description: 'Add your emergency contact details in the employee database.', dueDate: 'Jun 28, 2026', status: 'Pending', priority: 'Medium', assignedTo: 'Employee' },
    { id: 3, title: 'Submit Weekly Report', description: 'Draft your weekly progress report for Q2 goals.', dueDate: 'Jun 26, 2026', status: 'Pending', priority: 'High', assignedTo: 'Employee' }
  ],

  // Departments State
  departments: [
    { id: 'DEP001', name: 'Engineering', head: 'Sarah Jenkins', employeeCount: 24, status: 'Active', icon: '💻' },
    { id: 'DEP002', name: 'Product', head: 'Michael Brown', employeeCount: 8, status: 'Active', icon: '🚀' },
    { id: 'DEP003', name: 'Design', head: 'David Wilson', employeeCount: 6, status: 'Active', icon: '🎨' },
    { id: 'DEP004', name: 'Human Resources', head: 'Emma Thomas', employeeCount: 4, status: 'Active', icon: '👥' },
    { id: 'DEP005', name: 'Marketing', head: 'Linda Martinez', employeeCount: 12, status: 'Active', icon: '📈' }
  ],

  // Announcements State
  announcements: [
    { id: 1, title: 'Welcome to the New Portal', message: 'We have updated the Employee Management System with new features. Please explore your dashboard!', date: 'Jun 22, 2026', author: 'HR Department' }
  ],

  // Salary State
  salaries: [
    { employeeId: 'EMP001', base: 120000, bonus: 5000, deductions: 2500, lastPaid: 'May 2026' },
    { employeeId: 'EMP002', base: 110000, bonus: 0, deductions: 2000, lastPaid: 'May 2026' },
    { employeeId: 'EMP003', base: 95000, bonus: 2000, deductions: 1500, lastPaid: 'May 2026' },
    { employeeId: 'EMP004', base: 85000, bonus: 1000, deductions: 1000, lastPaid: 'May 2026' },
    { employeeId: 'EMP005', base: 115000, bonus: 0, deductions: 2200, lastPaid: 'May 2026' },
    { employeeId: 'EMP006', base: 130000, bonus: 10000, deductions: 3000, lastPaid: 'May 2026' },
    { employeeId: 'EMP007', base: 90000, bonus: 0, deductions: 1500, lastPaid: 'May 2026' }
  ],
  
  payslips: [
    { id: 1, employeeId: 'EMP001', month: 'May', year: 2026, base: 10000, bonus: 416, deductions: 208, net: 10208, status: 'Paid' },
    { id: 2, employeeId: 'EMP002', month: 'May', year: 2026, base: 9166, bonus: 0, deductions: 166, net: 9000, status: 'Paid' }
  ],

  // Current logged in user status
  userClockedIn: false,
  clockInTime: null,

  // Theme State
  theme: 'dark',

  toggleTheme() {
    this.theme = this.theme === 'dark' ? 'light' : 'dark'
    document.documentElement.setAttribute('data-theme', this.theme)
  },

  // Adding actions
  addEmployee(employee) {
    this.employees.unshift({
      id: `EMP${String(this.employees.length + 1).padStart(3, '0')}`,
      avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(employee.name)}&background=3b82f6&color=fff`,
      ...employee
    })
  },

  addMaterial(material) {
    this.materials.unshift({
      id: Date.now(),
      date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
      ...material
    })
  },

  addDepartment(department) {
    this.departments.push({
      id: `DEP${String(this.departments.length + 1).padStart(3, '0')}`,
      employeeCount: 0,
      status: 'Active',
      ...department
    })
  },

  updateProfile(employeeId, profileData) {
    const emp = this.employees.find(e => e.id === employeeId)
    if (emp) {
      emp.phone = profileData.phone
      emp.address = profileData.address
    }
  },

  addAnnouncement(announcement) {
    this.announcements.unshift({
      id: Date.now(),
      date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
      ...announcement
    })
  },

  deleteAnnouncement(id) {
    this.announcements = this.announcements.filter(a => a.id !== id)
  },

  updateSalary(employeeId, newSalaryData) {
    const idx = this.salaries.findIndex(s => s.employeeId === employeeId)
    if (idx !== -1) {
      this.salaries[idx] = { ...this.salaries[idx], ...newSalaryData }
    } else {
      this.salaries.push({ employeeId, ...newSalaryData, lastPaid: 'Never' })
    }
  },

  generatePayslips() {
    const currentMonth = new Date().toLocaleString('en-US', { month: 'short' })
    const currentYear = new Date().getFullYear()
    
    this.salaries.forEach(salary => {
      // Create a new payslip
      const monthlyBase = Math.round(salary.base / 12)
      const monthlyBonus = Math.round(salary.bonus / 12)
      const monthlyDeductions = Math.round(salary.deductions / 12)
      const net = monthlyBase + monthlyBonus - monthlyDeductions
      
      this.payslips.unshift({
        id: Date.now() + Math.random(),
        employeeId: salary.employeeId,
        month: currentMonth,
        year: currentYear,
        base: monthlyBase,
        bonus: monthlyBonus,
        deductions: monthlyDeductions,
        net: net,
        status: 'Paid'
      })
      
      // Update last paid
      salary.lastPaid = `${currentMonth} ${currentYear}`
    })
  },

  toggleClock() {
    if (!this.currentUser) return;

    const now = new Date()
    const timeString = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    const dateString = now.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
    
    if (!this.userClockedIn) {
      this.userClockedIn = true
      this.clockInTime = timeString
      this.attendanceLogs.unshift({
        id: Date.now(),
        name: this.currentUser.name,
        role: this.currentUser.role,
        date: dateString,
        checkIn: timeString,
        checkOut: '--',
        status: now.getHours() < 9 ? 'On Time' : 'Late'
      })
    } else {
      this.userClockedIn = false
      if (this.attendanceLogs.length > 0 && this.attendanceLogs[0].name === this.currentUser.name) {
        this.attendanceLogs[0].checkOut = timeString
      }
    }
  }
})
