import React from 'react';
import { differenceInWeeks } from 'date-fns';
import WeekBox from './WeekBox';

const LifeGrid = () => {
    const TOTAL_WEEKS = 4680; // 90 years * 52 weeks
    // Hardcoded birth date for now as per requirements
    const birthDate = new Date('2000-01-01');
    const currentDate = new Date();

    const weeksLived = differenceInWeeks(currentDate, birthDate);

    const handleWeekClick = (weekId) => {
        console.log(`Week ID: ${weekId} clicked`);
    };

    return (
        <div className="w-full">
            <div
                className="grid gap-1"
                style={{ gridTemplateColumns: 'repeat(52, minmax(0, 1fr))' }}
            >
                {Array.from({ length: TOTAL_WEEKS }).map((_, index) => {
                    const weekId = index + 1;
                    let status = 'future';
                    if (index < weeksLived) {
                        status = 'past';
                    } else if (index === weeksLived) {
                        status = 'current';
                    }

                    return (
                        <WeekBox
                            key={weekId}
                            weekId={weekId}
                            status={status}
                            onClick={handleWeekClick}
                        />
                    );
                })}
            </div>
        </div>
    );
};

export default LifeGrid;
