'use client';

import { useState } from 'react';
import DashboardLayout from '@/components/DashboardLayout';
import { users as dummyUsers } from '@/data/dummy';
import {
  FaShieldAlt,
  FaLock,
  FaUnlock,
  FaExclamationTriangle,
  FaRegCheckCircle,
  FaChevronLeft,
  FaChevronRight,
} from 'react-icons/fa';

export default function UsersPage() {
  const [users, setUsers] = useState(dummyUsers);
  const [currentPage, setCurrentPage] = useState(1);
  const usersPerPage = 10;

  const sensitivityLevels = [
    { key: 'low', label: 'Low', icon: <FaUnlock /> },
    { key: 'medium', label: 'Medium', icon: <FaShieldAlt /> },
    { key: 'high', label: 'High', icon: <FaLock /> },
  ];

  const securityLevels = [
    { key: 'level1', label: 'Level 1', icon: <FaRegCheckCircle /> },
    { key: 'level2', label: 'Level 2', icon: <FaShieldAlt /> },
    { key: 'level3', label: 'Level 3', icon: <FaExclamationTriangle /> },
  ];

  const handleSensitivityChange = (id, newLevel) => {
    setUsers((prev) =>
      prev.map((u) =>
        u.id === id ? { ...u, sensitivity: newLevel } : u
      )
    );
  };

  const handleSecurityChange = (id, newLevel) => {
    setUsers((prev) =>
      prev.map((u) =>
        u.id === id ? { ...u, security: newLevel } : u
      )
    );
  };

  const handleSave = (user) => {
    alert(`✅ Settings saved for ${user.name}\nSensitivity: ${user.sensitivity}\nSecurity: ${user.security}`);
  };

  // Pagination logic
  const totalPages = Math.ceil(users.length / usersPerPage);
  const indexOfLastUser = currentPage * usersPerPage;
  const indexOfFirstUser = indexOfLastUser - usersPerPage;
  const currentUsers = users.slice(indexOfFirstUser, indexOfLastUser);

  const handleNextPage = () => {
    if (currentPage < totalPages) setCurrentPage((prev) => prev + 1);
  };

  const handlePrevPage = () => {
    if (currentPage > 1) setCurrentPage((prev) => prev - 1);
  };

  return (
    <DashboardLayout>
      <div className="p-6 md:p-10 w-full">
        <h1 className="text-3xl font-bold text-slate-900 mb-8 flex items-center gap-3">
          <FaShieldAlt className="text-blue-600" />
          User Sensitivity & Security
        </h1>

        <div className="overflow-x-auto bg-white border border-slate-200 rounded-lg shadow-md">
          <table className="w-full text-sm text-left text-slate-600">
            <thead className="bg-gradient-to-r from-blue-100 to-blue-200 text-slate-700 text-sm uppercase">
              <tr>
                <th className="px-4 py-3">Name</th>
                <th className="px-4 py-3">Phone</th>
                <th className="px-4 py-3">Age</th>
                <th className="px-4 py-3">Country</th>
                <th className="px-4 py-3">Sensitivity</th>
                <th className="px-4 py-3">Security</th>
                <th className="px-4 py-3 text-right">Action</th>
              </tr>
            </thead>
            <tbody>
              {currentUsers.map((user, index) => (
                <tr
                  key={user.id}
                  className={`border-t ${
                    index % 2 === 0 ? 'bg-slate-50' : 'bg-white'
                  }`}
                >
                  <td className="px-4 py-3 font-medium text-slate-900">{user.name}</td>
                  <td className="px-4 py-3">{user.phone}</td>
                  <td className="px-4 py-3">{user.age}</td>
                  <td className="px-4 py-3">{user.country}</td>

                  {/* Sensitivity */}
                  <td className="px-4 py-3">
                    <div className="flex gap-2">
                      {sensitivityLevels.map((level) => (
                        <button
                          key={level.key}
                          onClick={() => handleSensitivityChange(user.id, level.key)}
                          className={`flex items-center justify-center gap-1 px-2 py-1 rounded-lg text-xs border
                            ${
                              user.sensitivity === level.key
                                ? 'bg-blue-600 text-white border-blue-600'
                                : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-50'
                            }`}
                        >
                          {level.icon}
                          {level.label}
                        </button>
                      ))}
                    </div>
                  </td>

                  {/* Security */}
                  <td className="px-4 py-3">
                    <div className="flex gap-2">
                      {securityLevels.map((level) => (
                        <button
                          key={level.key}
                          onClick={() => handleSecurityChange(user.id, level.key)}
                          className={`flex items-center justify-center gap-1 px-2 py-1 rounded-lg text-xs border
                            ${
                              user.security === level.key
                                ? 'bg-green-600 text-white border-green-600'
                                : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-50'
                            }`}
                        >
                          {level.icon}
                          {level.label}
                        </button>
                      ))}
                    </div>
                  </td>

                  <td className="px-4 py-3 text-right">
                    <button
                      onClick={() => handleSave(user)}
                      className="px-3 py-1.5 bg-indigo-600 text-white text-xs rounded-md hover:bg-indigo-700 transition-all"
                    >
                      Save
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {/* Pagination Controls */}
          <div className="flex justify-between items-center px-6 py-4 border-t bg-slate-50">
            <button
              onClick={handlePrevPage}
              disabled={currentPage === 1}
              className={`flex items-center gap-2 px-3 py-1.5 rounded-md text-sm border transition-all ${
                currentPage === 1
                  ? 'text-slate-400 border-slate-200 cursor-not-allowed'
                  : 'text-slate-700 border-slate-300 hover:bg-slate-100'
              }`}
            >
              <FaChevronLeft /> Previous
            </button>

            <span className="text-slate-700 text-sm">
              Page {currentPage} of {totalPages}
            </span>

            <button
              onClick={handleNextPage}
              disabled={currentPage === totalPages}
              className={`flex items-center gap-2 px-3 py-1.5 rounded-md text-sm border transition-all ${
                currentPage === totalPages
                  ? 'text-slate-400 border-slate-200 cursor-not-allowed'
                  : 'text-slate-700 border-slate-300 hover:bg-slate-100'
              }`}
            >
              Next <FaChevronRight />
            </button>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
