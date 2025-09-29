// User data with different roles
export const users = [
  {
    id: 1,
    email: 'superadmin@chatapp.com',
    password: 'superadmin123',
    role: 'superadmin',
    name: 'Samantha Blake',
    avatar: 'SB',
    department: 'Executive Management',
    phone: '+1 (555) 000-1111',
    joinDate: '2020-01-10',
    lastLogin: '2025-09-25 08:15:00',
    permissions: ['all'],
    status: 'active',
    pageAccess: ['dashboard', 'chat-record', 'users', 'blocking', 'reports', 'ttl', 'settings'],
  },
  {
    id: 2,
    email: 'admin@chatapp.com',
    password: 'admin123',
    role: 'admin',
    name: 'Alice Carter',
    avatar: 'AC',
    department: 'Platform Management',
    phone: '+1 (555) 101-2020',
    joinDate: '2021-05-10',
    lastLogin: '2025-09-22 09:30:00',
    pageAccess: ['dashboard', 'chat-record', 'users', 'blocking', 'reports', 'ttl', 'settings'],
    status: 'active'
  },
  {
    id: 3,
    email: 'user@chatapp.com',
    password: 'user123',
    role: 'user',
    name: 'Brian Lee',
    avatar: 'BL',
    department: 'General Users',
    phone: '+1 (555) 303-4040',
    joinDate: '2022-08-18',
    lastLogin: '2025-09-21 20:15:00',
    permissions: ['dashboard', 'chat-record', 'profile'],
    status: 'active'
  },
  {
    id: 4,
    email: 'guest@chatapp.com',
    password: 'guest123',
    role: 'guest',
    name: 'Charlie Kim',
    avatar: 'CK',
    department: 'Guest Access',
    phone: '+1 (555) 505-6060',
    joinDate: '2023-03-12',
    lastLogin: '2025-09-20 15:42:00',
    permissions: ['dashboard', 'chat-record'],
    status: 'active'
  }
];

// Role definitions
export const roles = {
  superadmin: {
    name: 'Super Admin',
    description: 'Highest level access to all modules and settings',
    color: 'purple',
    permissions: ['all'],
    level: 4
  },
  admin: {
    name: 'Admin',
    description: 'Full system access including user and chat management',
    color: 'red',
    permissions: ['dashboard', 'chat-record', 'users', 'blocking', 'reports', 'ttl', 'settings'],
    level: 3
  },
  manager: {
    name: 'Manager',
    description: 'Manage users and review records with limited settings',
    color: 'blue',
    permissions: ['dashboard', 'chat-record', 'users', 'reports'],
    level: 2
  },
  user: {
    name: 'User',
    description: 'Can send messages, join groups, and manage their profile',
    color: 'green',
    permissions: ['dashboard', 'chat-record', 'profile'],
    level: 1
  },
  guest: {
    name: 'Guest',
    description: 'Limited access to basic chat features',
    color: 'gray',
    permissions: ['dashboard'],
    level: 0
  }
};

// Permission definitions
export const permissions = {
  all: 'Full System Access',
  dashboard: 'Dashboard Overview',
  'chat-record': 'Chat Records',
  users: 'User Management',
  blocking: 'Blocking Management',
  reports: 'Reports & Analytics',
  ttl: 'TTL Management',
  settings: 'App Settings',
  profile: 'Profile Customization'
};
