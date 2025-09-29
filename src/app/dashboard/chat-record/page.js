'use client';

import { useState } from 'react';
import DashboardLayout from '@/components/DashboardLayout'
export default function ChatRecordPage() {
    const [sensitivity, setSensitivity] = useState('medium'); // default Medium
    const [security, setSecurity] = useState('level2'); // default Level 2

    // Pending values before saving
    const [pendingSensitivity, setPendingSensitivity] = useState(sensitivity);
    const [pendingSecurity, setPendingSecurity] = useState(security);

    const sensitivityLevels = ['low', 'medium', 'high'];
    const securityLevels = ['level1', 'level2', 'level3'];

    const handleSaveAll = () => {
        setSensitivity(pendingSensitivity);
        setSecurity(pendingSecurity);
        alert('Changes saved successfully');
    };

    return (
        <DashboardLayout>
            <div className="p-6 md:p-10 w-full">
                <h1 className="text-2xl font-bold text-slate-900 mb-6">Chat Records</h1>

                {/* Sensitivity Levels */}
                <div className="mb-10">
                    <h2 className="text-lg font-semibold text-slate-800 mb-4">Sensitivity Levels</h2>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                        {sensitivityLevels.map((level) => (
                            <button
                                key={level}
                                onClick={() => setPendingSensitivity(level)}
                                className={`w-full px-4 py-3 rounded-xl border text-sm font-medium transition-all 
                  ${pendingSensitivity === level
                                        ? 'bg-blue-600 text-white border-blue-600 shadow-md'
                                        : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-50'
                                    }`}
                            >
                                {level.charAt(0).toUpperCase() + level.slice(1)}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Security Features */}
                <div className="mb-10">
                    <h2 className="text-lg font-semibold text-slate-800 mb-4">Security Features</h2>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                        {securityLevels.map((level) => (
                            <button
                                key={level}
                                onClick={() => setPendingSecurity(level)}
                                className={`w-full px-4 py-3 rounded-xl border text-sm font-medium transition-all 
                  ${pendingSecurity === level
                                        ? 'bg-green-600 text-white border-green-600 shadow-md'
                                        : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-50'
                                    }`}
                            >
                                {level.replace('level', 'Level ')}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Save All Button */}
                <div className="flex justify-end">
                    <button
                        onClick={handleSaveAll}
                        className="px-6 py-2 rounded-lg bg-indigo-600 text-white text-sm font-medium hover:bg-indigo-700 transition-all"
                    >
                        Save Changes
                    </button>
                </div>

                {/* Status Display */}
                <div className="mt-10 p-4 bg-slate-50 border border-slate-200 rounded-lg">
                    <p className="text-sm text-slate-700">
                        <span className="font-semibold">Active Sensitivity:</span>{' '}
                        <span className="capitalize">{sensitivity}</span>
                    </p>
                    <p className="text-sm text-slate-700 mt-2">
                        <span className="font-semibold">Active Security Feature:</span>{' '}
                        {security.replace('level', 'Level ')}
                    </p>
                </div>
            </div>
        </DashboardLayout>
    );
}
