'use client';

import { useState, useMemo, useEffect } from 'react';
import DashboardLayout from '@/components/DashboardLayout';
import { users as dummyUsers } from '@/data/dummy';
import { FaUserCircle, FaEye, FaBan } from 'react-icons/fa';

export default function ReportsPage() {
    const [users, setUsers] = useState(
        dummyUsers.map((u, i) => ({
            ...u,
            reported: i % 2 === 0,
            reportReason: i % 2 === 0 ? 'Spamming inappropriate content' : '',
            blocked: false,
            blockReason: '',
        }))
    );

    const [selectedUser, setSelectedUser] = useState(null);
    const [nameFilter, setNameFilter] = useState('');
    const [phoneFilter, setPhoneFilter] = useState('');
    const [page, setPage] = useState(1);
    const rowsPerPage = 5;
    const reportedUsers = useMemo(() => {
        return users.filter(
            (u) =>
                u.reported &&
                u.name.toLowerCase().includes(nameFilter.toLowerCase()) &&
                u.phone.toLowerCase().includes(phoneFilter.toLowerCase())
        );
    }, [users, nameFilter, phoneFilter]);

    const totalPages = Math.max(1, Math.ceil(reportedUsers.length / rowsPerPage));
    useEffect(() => {
        if (page > totalPages) setPage(totalPages);
    }, [totalPages, page]);

    const paginatedUsers = reportedUsers.slice(
        (page - 1) * rowsPerPage,
        page * rowsPerPage
    );

    const handleBlock = (id, reason) => {
        setUsers((prev) =>
            prev.map((u) => (u.id === id ? { ...u, blocked: true, blockReason: reason } : u))
        );
        setSelectedUser(null);
    };

    return (
        <DashboardLayout>
            <div className="p-6 md:p-10 w-full">
                <h1 className="text-2xl font-bold text-slate-900 mb-6">Reported Users</h1>
                <div className="mb-6 flex flex-col md:flex-row gap-4">
                    <input
                        type="text"
                        placeholder="Filter by name..."
                        value={nameFilter}
                        onChange={(e) => {
                            setPage(1);
                            setNameFilter(e.target.value);
                        }}
                        className="w-full md:w-1/3 px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                    <input
                        type="text"
                        placeholder="Filter by phone..."
                        value={phoneFilter}
                        onChange={(e) => {
                            setPage(1);
                            setPhoneFilter(e.target.value);
                        }}
                        className="w-full md:w-1/3 px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                </div>

                <div className="overflow-x-auto bg-white border border-slate-200 rounded-lg shadow-sm">
                    <table className="w-full text-sm text-left text-slate-600">
                        <thead className="bg-slate-100 text-slate-700 text-sm uppercase">
                            <tr>
                                <th className="px-4 py-3">Profile</th>
                                <th className="px-4 py-3">Name</th>
                                <th className="px-4 py-3">Phone</th>
                                <th className="px-4 py-3">Country</th>
                                <th className="px-4 py-3">Status</th>
                                <th className="px-4 py-3">Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            {paginatedUsers.map((user) => {
                                const Icon = user.profileIcon || FaUserCircle;
                                return (
                                    <tr key={user.id} className="border-t hover:bg-slate-50">
                                        <td className="px-4 py-3">
                                            <Icon className="w-8 h-8 text-slate-500" />
                                        </td>
                                        <td className="px-4 py-3 font-medium text-slate-900">{user.name}</td>
                                        <td className="px-4 py-3">{user.phone}</td>
                                        <td className="px-4 py-3">{user.country}</td>
                                        <td className="px-4 py-3">
                                            {user.blocked ? (
                                                <span className="px-2 py-1 text-xs font-medium bg-red-100 text-red-800 rounded-full">
                                                    Blocked
                                                </span>
                                            ) : (
                                                <span className="px-2 py-1 text-xs font-medium bg-yellow-100 text-yellow-800 rounded-full">
                                                    Reported
                                                </span>
                                            )}
                                        </td>
                                        <td className="px-4 py-3">
                                            <button
                                                onClick={() => setSelectedUser(user)}
                                                className="inline-flex items-center px-3 py-1 text-xs font-medium text-white bg-blue-600 rounded hover:bg-blue-700"
                                            >
                                                <FaEye className="mr-1" /> View
                                            </button>
                                        </td>
                                    </tr>
                                );
                            })}

                            {paginatedUsers.length === 0 && (
                                <tr>
                                    <td colSpan={6} className="px-4 py-6 text-center text-slate-500">
                                        No reported users
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>

                {totalPages > 1 && (
                    <div className="flex items-center justify-between mt-6">
                        <button
                            onClick={() => setPage((p) => Math.max(p - 1, 1))}
                            disabled={page === 1}
                            className="px-4 py-2 rounded-md border border-slate-300 text-slate-700 disabled:opacity-50"
                        >
                            Previous
                        </button>
                        <span className="text-slate-600">
                            Page {page} of {totalPages}
                        </span>
                        <button
                            onClick={() => setPage((p) => Math.min(p + 1, totalPages))}
                            disabled={page === totalPages}
                            className="px-4 py-2 rounded-md border border-slate-300 text-slate-700 disabled:opacity-50"
                        >
                            Next
                        </button>
                    </div>
                )}
            </div>
            {selectedUser && (
                <ReportModal
                    user={selectedUser}
                    onClose={() => setSelectedUser(null)}
                    onBlock={handleBlock}
                />
            )}
        </DashboardLayout>
    );
}
function ReportModal({ user, onClose, onBlock }) {
    const [blockReason, setBlockReason] = useState('');

    const handleBlockClick = () => {
        if (!blockReason.trim()) {
            alert('Please provide a block reason');
            return;
        }
        onBlock(user.id, blockReason);
    };

    return (
       <div className="fixed inset-0 flex items-center justify-center bg-black/40 backdrop-blur-sm z-50 transition-all">
            <div className="bg-white rounded-lg p-6 w-full max-w-md">
                <h3 className="text-lg font-medium text-slate-900 mb-4">Report Details for {user.name}</h3>

                <p className="mb-4">
                    <span className="font-semibold">Reported Issue:</span> {user.reportReason || '—'}
                </p>

                {!user.blocked && (
                    <div className="mb-4">
                        <label className="block text-sm font-medium text-slate-700 mb-1">Block Reason</label>
                        <textarea
                            value={blockReason}
                            onChange={(e) => setBlockReason(e.target.value)}
                            className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                            rows={3}
                            placeholder="Enter reason for blocking"
                        />
                    </div>
                )}

                <div className="flex justify-end space-x-3">
                    <button
                        onClick={onClose}
                        className="px-4 py-2 border border-slate-300 rounded-lg text-sm font-medium text-slate-700 bg-white hover:bg-slate-50"
                    >
                        Close
                    </button>
                    {!user.blocked && (
                        <button
                            onClick={handleBlockClick}
                            className="px-4 py-2 border border-transparent rounded-lg text-sm font-medium text-white bg-red-600 hover:bg-red-700"
                        >
                            <FaBan className="mr-1 inline" /> Block User
                        </button>
                    )}
                </div>
            </div>
        </div>
    );
}
