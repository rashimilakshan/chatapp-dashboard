'use client';

import DashboardLayout from '@/components/DashboardLayout';
import Link from 'next/link';
import { useAuth } from '@/contexts/AuthContext';

// Sample data for dashboard
const stats = [
  {
    name: 'Total Users',
    value: '5,234',
    change: '+3.2%',
    changeType: 'positive',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5V10h-5M2 20h5V4H2m7 16h6V8H9v12z" />
      </svg>
    ),
  },
  {
    name: 'Active Chats',
    value: '1,024',
    change: '+8.4%',
    changeType: 'positive',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
  {
    name: 'New Users',
    value: '58',
    change: '+5.1%',
    changeType: 'positive',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5V4h-5M2 20h5V8H2m7 12h6V12H9v8z" />
      </svg>
    ),
  },
  {
    name: 'Media Shared',
    value: '12,430',
    change: '-1.8%',
    changeType: 'negative',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4-4-4-4m6 8h10M4 20h16V4H4v16z" />
      </svg>
    ),
  },
];

// Recent Chats
const recentChats = [
  {
    id: 1,
    name: 'Team Alpha',
    lastMessage: 'Let’s finalize the design!',
    time: '10:30 AM',
    status: 'active',
    avatar: 'TA',
  },
  {
    id: 2,
    name: 'Brian Lee',
    lastMessage: 'Got it, thanks!',
    time: '11:15 AM',
    status: 'online',
    avatar: 'BL',
  },
  {
    id: 3,
    name: 'Project X',
    lastMessage: 'Deadline moved to Friday.',
    time: '1:45 PM',
    status: 'busy',
    avatar: 'PX',
  },
  {
    id: 4,
    name: 'Alice Carter',
    lastMessage: 'See you at 5!',
    time: '3:10 PM',
    status: 'offline',
    avatar: 'AC',
  },
];

// Online Users
const onlineUsers = [
  { id: 1, name: 'John Doe', status: 'online', lastSeen: 'Now' },
  { id: 2, name: 'Emily Davis', status: 'busy', lastSeen: '2m ago' },
  { id: 3, name: 'Michael Brown', status: 'online', lastSeen: 'Now' },
  { id: 4, name: 'Sarah Johnson', status: 'away', lastSeen: '10m ago' },
];

// Notifications
const notifications = [
  { id: 1, type: 'mention', message: 'You were mentioned in Team Alpha chat', time: '5m ago' },
  { id: 2, type: 'file', message: 'Alice uploaded a new document', time: '20m ago' },
  { id: 3, type: 'group', message: 'You were added to Project X group', time: '1h ago' },
];

export default function DashboardPage() {
  const { user } = useAuth();

  const getStatusColor = (status) => {
    switch (status) {
      case 'active':
      case 'online':
        return 'bg-green-100 text-green-800';
      case 'offline':
        return 'bg-gray-100 text-gray-800';
      case 'busy':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-slate-100 text-slate-800';
    }
  };


  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Page Header */}
        <div className="bg-gradient-to-r from-indigo-600 to-indigo-700 rounded-lg shadow-sm">
          <div className="px-6 py-8 sm:px-8">
            <div className="sm:flex sm:items-center sm:justify-between">
              <div>
                <h1 className="text-2xl font-bold text-white">Welcome back, {user?.name || 'User'}!</h1>
                <p className="mt-2 text-indigo-100">
                  Here's what's happening in your ChatApp today.
                </p>
              </div>
              <div className="mt-4 sm:mt-0">
                <div className="text-right">
                  <p className="text-sm text-indigo-100">Today</p>
                  <p className="text-lg font-semibold text-white">
                    {new Date().toLocaleDateString('en-US', {
                      weekday: 'long',
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric'
                    })}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.name} className="bg-white overflow-hidden shadow-sm rounded-lg border border-slate-200 hover:shadow-md transition-shadow">
              <div className="p-5">
                <div className="flex items-center">
                  <div className="flex-shrink-0">
                    <div className="text-indigo-600">{stat.icon}</div>
                  </div>
                  <div className="ml-5 w-0 flex-1">
                    <dl>
                      <dt className="text-sm font-medium text-slate-500 truncate">{stat.name}</dt>
                      <dd className="flex items-baseline">
                        <div className="text-2xl font-bold text-slate-900">{stat.value}</div>
                        <div
                          className={`ml-2 flex items-baseline text-sm font-semibold ${stat.changeType === 'positive' ? 'text-green-600' : 'text-red-600'
                            }`}
                        >
                          {stat.changeType === 'positive' ? (
                            <svg className="self-center flex-shrink-0 h-4 w-4 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                              <path fillRule="evenodd" d="M5.293 9.707a1 1 0 010-1.414l4-4a1 1 0 011.414 0l4 4a1 1 0 01-1.414 1.414L11 7.414V15a1 1 0 11-2 0V7.414L6.707 9.707a1 1 0 01-1.414 0z" clipRule="evenodd" />
                            </svg>
                          ) : (
                            <svg className="self-center flex-shrink-0 h-4 w-4 text-red-500" fill="currentColor" viewBox="0 0 20 20">
                              <path fillRule="evenodd" d="M14.707 10.293a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 111.414-1.414L9 12.586V5a1 1 0 012 0v7.586l2.293-2.293a1 1 0 011.414 0z" clipRule="evenodd" />
                            </svg>
                          )}
                          <span className="ml-1">{stat.change}</span>
                        </div>
                      </dd>
                    </dl>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {/* Recent Chats */}
          <div className="lg:col-span-2">
            <div className="bg-white shadow-sm rounded-lg border border-slate-200">
              <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between">
                <h3 className="text-lg font-medium text-slate-900">Recent Chats</h3>
                <span className="bg-indigo-100 text-indigo-800 text-xs font-medium px-2.5 py-0.5 rounded-full">
                  {recentChats.length} chats
                </span>
              </div>
              <div className="divide-y divide-slate-200">
                {recentChats.map((chat) => (
                  <div key={chat.id} className="p-6 hover:bg-slate-50 transition-colors flex justify-between items-center">
                    <div className="flex items-center space-x-4">
                      <div className="h-10 w-10 rounded-full bg-indigo-600 flex items-center justify-center text-white">
                        {chat.avatar}
                      </div>
                      <div>
                        <p className="text-sm font-medium text-slate-900">{chat.name}</p>
                        <p className="text-sm text-slate-500 truncate">{chat.lastMessage}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-sm text-slate-500">{chat.time}</p>
                      <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${getStatusColor(chat.status)}`}>
                        {chat.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
              <div className="px-6 py-3 bg-slate-50 border-t border-slate-200">
                <Link href="/dashboard/chats" className="text-sm font-medium text-indigo-600 hover:text-indigo-500">
                  View all chats →
                </Link>
              </div>
            </div>
          </div>

          {/* Online Users + Notifications */}
          <div className="space-y-6">
            {/* Online Users */}
            <div className="bg-white shadow-sm rounded-lg border border-slate-200">
              <div className="px-6 py-4 border-b border-slate-200">
                <h3 className="text-lg font-medium text-slate-900">Online Users</h3>
              </div>
              <div className="divide-y divide-slate-200">
                {onlineUsers.map((u) => (
                  <div key={u.id} className="p-4 flex justify-between items-center">
                    <div>
                      <p className="text-sm font-medium">{u.name}</p>
                      <p className="text-xs text-slate-500">Last seen: {u.lastSeen}</p>
                    </div>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(u.status)}`}>
                      {u.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Notifications */}
            <div className="bg-white shadow-sm rounded-lg border border-slate-200">
              <div className="px-6 py-4 border-b border-slate-200">
                <h3 className="text-lg font-medium text-slate-900">Notifications</h3>
              </div>
              <div className="p-4 space-y-3">
                {notifications.map((n) => (
                  <div key={n.id} className="p-3 bg-slate-50 rounded-lg border border-slate-200">
                    <p className="text-sm font-medium">{n.message}</p>
                    <p className="text-xs text-slate-500">{n.time}</p>
                  </div>
                ))}
              </div>
              <div className="px-6 py-3 bg-slate-50 border-t border-slate-200">
                <Link href="/dashboard/notifications" className="text-sm font-medium text-indigo-600 hover:text-indigo-500">
                  View all →
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="bg-white shadow-sm rounded-lg border border-slate-200">
          <div className="px-6 py-4 border-b border-slate-200">
            <h3 className="text-lg font-medium text-slate-900">Quick Actions</h3>
          </div>
          <div className="p-6">
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
              <button className="flex flex-col items-center p-4 border-2 border-dashed border-slate-300 rounded-lg hover:border-indigo-400 hover:bg-indigo-50">
                <svg className="w-8 h-8 text-slate-400 mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v12m6-6H6" />
                </svg>
                <span className="text-sm font-medium text-slate-900">New Chat</span>
              </button>
              <button className="flex flex-col items-center p-4 border-2 border-dashed border-slate-300 rounded-lg hover:border-indigo-400 hover:bg-indigo-50">
                <svg className="w-8 h-8 text-slate-400 mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5V4h-5M2 20h5V8H2m7 12h6V12H9v8z" />
                </svg>
                <span className="text-sm font-medium text-slate-900">Create Group</span>
              </button>
              <button className="flex flex-col items-center p-4 border-2 border-dashed border-slate-300 rounded-lg hover:border-indigo-400 hover:bg-indigo-50">
                <svg className="w-8 h-8 text-slate-400 mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4-4-4-4m6 8h10" />
                </svg>
                <span className="text-sm font-medium text-slate-900">Send Media</span>
              </button>
              <button className="flex flex-col items-center p-4 border-2 border-dashed border-slate-300 rounded-lg hover:border-indigo-400 hover:bg-indigo-50">
                <svg className="w-8 h-8 text-slate-400 mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6M5 7h14" />
                </svg>
                <span className="text-sm font-medium text-slate-900">Manage Profile</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
