'use client';

import { useState, useMemo } from 'react';
import DashboardLayout from '@/components/DashboardLayout';
import { users as dummyUsers } from '@/data/dummy';
import { FaUserCircle, FaBan, FaLock, FaUnlock } from 'react-icons/fa';

export default function BlockingPage() {
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const rowsPerPage = 5;

  // local copy of users with block info
  const [users, setUsers] = useState(
    dummyUsers.map((u) => ({ ...u, blocked: false, reason: '' }))
  );

  // filter users by name
  const filteredUsers = useMemo(() => {
    return users.filter((u) =>
      u.name.toLowerCase().includes(search.toLowerCase())
    );
  }, [search, users]);

  // paginate
  const totalPages = Math.ceil(filteredUsers.length / rowsPerPage);
  const paginatedUsers = filteredUsers.slice(
    (page - 1) * rowsPerPage,
    page * rowsPerPage
  );

  const handleBlock = (id, reason) => {
    setUsers(users.map(u => u.id === id ? { ...u, blocked: true, reason } : u));
  };

  const handleUnblock = (id) => {
    setUsers(users.map(u => u.id === id ? { ...u, blocked: false, reason: '' } : u));
  };

  return (
    <DashboardLayout>
      <div className="p-6 md:p-10 w-full">
        <h1 className="text-2xl font-bold text-slate-900 mb-6">User Blocking</h1>

        {/* Search Field */}
        <div className="mb-6">
          <input
            type="text"
            placeholder="Filter by name..."
            value={search}
            onChange={(e) => {
              setPage(1); // reset page
              setSearch(e.target.value);
            }}
            className="w-full md:w-1/3 px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Users Table */}
        <div className="overflow-x-auto bg-white border border-slate-200 rounded-lg shadow-sm">
          <table className="w-full text-sm text-left text-slate-600">
            <thead className="bg-slate-100 text-slate-700 text-sm uppercase">
              <tr>
                <th className="px-4 py-3">Profile</th>
                <th className="px-4 py-3">Name</th>
                <th className="px-4 py-3">Phone</th>
                <th className="px-4 py-3">Age</th>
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
                    <td className="px-4 py-3">{user.age}</td>
                    <td className="px-4 py-3">{user.country}</td>
                    <td className="px-4 py-3">
                      {user.blocked ? (
                        <span className="inline-flex items-center px-2 py-1 text-xs font-medium bg-red-100 text-red-800 rounded-full">
                          Blocked
                        </span>
                      ) : (
                        <span className="inline-flex items-center px-2 py-1 text-xs font-medium bg-green-100 text-green-800 rounded-full">
                          Active
                        </span>
                      )}
                    </td>
                    <td className="px-4 py-3 space-x-2">
                      {!user.blocked ? (
                        <BlockButton user={user} onBlock={handleBlock} />
                      ) : (
                        <button
                          onClick={() => handleUnblock(user.id)}
                          className="inline-flex items-center px-3 py-1 text-xs font-medium text-white bg-blue-600 rounded hover:bg-blue-700"
                        >
                          <FaUnlock className="mr-1" /> Unblock
                        </button>
                      )}
                    </td>
                  </tr>
                );
              })}
              {paginatedUsers.length === 0 && (
                <tr>
                  <td colSpan={7} className="px-4 py-6 text-center text-slate-500">
                    No users found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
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
      </div>
    </DashboardLayout>
  );
}

// Block button with modal
function BlockButton({ user, onBlock }) {
  const [isOpen, setIsOpen] = useState(false);
  const [reason, setReason] = useState('');

  const handleSave = () => {
    if (reason.trim() === '') return alert('Please provide a reason');
    onBlock(user.id, reason);
    setReason('');
    setIsOpen(false);
  };

  return (
    <>
      <button
        onClick={() => setIsOpen(true)}
        className="inline-flex items-center px-3 py-1 text-xs font-medium text-white bg-red-600 rounded hover:bg-red-700"
      >
        <FaBan className="mr-1" /> Block
      </button>

      {isOpen && (
      <div className="fixed inset-0 flex items-center justify-center bg-black/40 backdrop-blur-sm z-50 transition-all">
          <div className="bg-white rounded-lg p-6 w-full max-w-md">
            <h3 className="text-lg font-medium text-slate-900 mb-4">
              Block {user.name}
            </h3>
            <div className="mb-4">
              <label className="block text-sm font-medium text-slate-700 mb-1">
                Reason
              </label>
              <textarea
                value={reason}
                onChange={(e) => setReason(e.target.value)}
                className="block w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                rows={3}
                placeholder="Enter reason for blocking"
              />
            </div>
            <div className="flex space-x-3 justify-end">
              <button
                onClick={() => setIsOpen(false)}
                className="px-4 py-2 border border-slate-300 rounded-lg text-sm font-medium text-slate-700 bg-white hover:bg-slate-50"
              >
                Cancel
              </button>
              <button
                onClick={handleSave}
                className="px-4 py-2 border border-transparent rounded-lg text-sm font-medium text-white bg-red-600 hover:bg-red-700"
              >
                Save
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
