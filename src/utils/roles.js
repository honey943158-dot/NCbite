export const ROLES = {
  STUDENT: 'student',
  OWNER: 'owner',
  ADMIN: 'admin',
}

export const ROLE_LABELS = {
  student: 'Student',
  owner: 'Cafe Owner',
  admin: 'Admin',
}

const DASHBOARD_PATHS = {
  student: '/student',
  owner: '/owner',
  admin: '/admin',
}

export const dashboardPath = (role) => DASHBOARD_PATHS[role] ?? '/'
