'use client';

import { useState } from 'react';
import DashboardLayout from '@/components/DashboardLayout';
import { FaClock, FaUsers, FaComments, FaShieldAlt, FaBan } from 'react-icons/fa';

export default function TTLAdminPanel() {
    const [ttl, setTtl] = useState('24h');
    const [sensitivity, setSensitivity] = useState('medium');

    return (
        <DashboardLayout>
            <div className="p-6 md:p-10 w-full space-y-8">
                <h1 className="text-3xl font-bold text-slate-900">TTL Admin Panel</h1>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="bg-white rounded-lg shadow-sm p-6 flex items-center space-x-4">
                        <FaUsers className="text-blue-500 text-3xl" />
                        <div>
                            <p className="text-sm text-slate-500">Total Users</p>
                            <h2 className="text-xl font-bold">12,540</h2>
                        </div>
                    </div>
                    <div className="bg-white rounded-lg shadow-sm p-6 flex items-center space-x-4">
                        <FaComments className="text-green-500 text-3xl" />
                        <div>
                            <p className="text-sm text-slate-500">Total Messages</p>
                            <h2 className="text-xl font-bold">254,980</h2>
                        </div>
                    </div>
                    <div className="bg-white rounded-lg shadow-sm p-6 flex items-center space-x-4">
                        <FaShieldAlt className="text-purple-500 text-3xl" />
                        <div>
                            <p className="text-sm text-slate-500">Security Level</p>
                            <h2 className="text-xl font-bold">Level 2</h2>
                        </div>
                    </div>
                </div>

                <div className="bg-white rounded-lg shadow-md p-6">
                    <h2 className="text-xl font-semibold mb-4 flex items-center">
                        <FaClock className="mr-2" /> TTL Settings
                    </h2>
                    <div className="flex items-center space-x-4">
                        <select
                            value={ttl}
                            onChange={(e) => setTtl(e.target.value)}
                            className="px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        >
                            <option value="1h">1 Hour</option>
                            <option value="24h">24 Hours</option>
                            <option value="7d">7 Days</option>
                            <option value="30d">30 Days</option>
                            <option value="custom">Custom</option>
                        </select>
                        <button className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg">
                            Update TTL
                        </button>
                    </div>
                </div>
            </div>
        </DashboardLayout>
    );
}
