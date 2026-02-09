import React from 'react';
import LifeGrid from './LifeGrid';

const Dashboard = () => {
    return (
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
            <div className="mb-6 flex justify-between items-center">
                <h2 className="text-xl font-semibold text-slate-800">Life in 90 Years</h2>
                <div className="flex gap-4 text-sm text-slate-600">
                    <div className="flex items-center gap-2">
                        <div className="w-3 h-3 bg-slate-700 rounded-sm"></div>
                        <span>Past</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <div className="w-3 h-3 bg-red-500 rounded-sm animate-pulse"></div>
                        <span>Current</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <div className="w-3 h-3 border border-slate-200 rounded-sm"></div>
                        <span>Future</span>
                    </div>
                </div>
            </div>

            <LifeGrid />
        </div>
    );
};

export default Dashboard;
