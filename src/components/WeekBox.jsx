import React from 'react';

const WeekBox = ({ status, weekId, onClick }) => {
    const baseClasses = "w-full aspect-square rounded-sm border transition-all duration-200 cursor-pointer";

    let statusClasses = "";
    if (status === 'past') {
        statusClasses = "bg-slate-700 border-slate-700 hover:bg-slate-600";
    } else if (status === 'current') {
        statusClasses = "bg-red-500 border-red-500 animate-pulse ring-2 ring-red-300 ring-offset-1";
    } else {
        // future
        statusClasses = "bg-transparent border-slate-200 hover:border-slate-300";
    }

    return (
        <div
            className={`${baseClasses} ${statusClasses}`}
            onClick={() => onClick(weekId)}
            title={`Week ${weekId}`}
        />
    );
};

export default WeekBox;
