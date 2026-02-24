import React, { useState, useEffect } from 'react';

const RealTimeClock = ({ timezoneOffset }) => {
    const [timeStr, setTimeStr] = useState('');

    useEffect(() => {
        // Generate the time string immediately
        const updateTime = () => {
            // Get current UTC time
            const now = new Date();
            // Add the city's timezone offset
            const localTime = new Date(now.getTime() + now.getTimezoneOffset() * 60000 + (timezoneOffset * 1000));

            const hours = localTime.getHours().toString().padStart(2, '0');
            const minutes = localTime.getMinutes().toString().padStart(2, '0');
            setTimeStr(`${hours}:${minutes}`);
        };

        updateTime();

        // Update every second
        const interval = setInterval(updateTime, 1000);
        return () => clearInterval(interval);
    }, [timezoneOffset]);

    return (
        <div className="real-time-clock">
            {timeStr}
        </div>
    );
};

export default RealTimeClock;
