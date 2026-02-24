import React, { useState, useEffect, useRef } from 'react';
import './AnimatedNumber.css';

// Easing function for smooth deceleration
const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3);

const AnimatedNumber = ({ value, duration = 800, format = (v) => v, className = '' }) => {
    const [displayValue, setDisplayValue] = useState(value);
    const [isAnimating, setIsAnimating] = useState(false);

    // Convert value to number for math if it's passed as string with symbols
    // The format function handles putting symbols back
    const numericTarget = typeof value === 'number' ? value : parseFloat(value);

    const prevValueRef = useRef(numericTarget);
    const animationRef = useRef(null);

    useEffect(() => {
        // If the target hasn't changed, or it's not a number, do nothing
        if (isNaN(numericTarget) || prevValueRef.current === numericTarget) {
            setDisplayValue(value);
            return;
        }

        const startValue = prevValueRef.current;
        const targetValue = numericTarget;
        const diff = targetValue - startValue;

        // Start animation state (triggers glow)
        setIsAnimating(true);

        let startTimestamp = null;

        const step = (timestamp) => {
            if (!startTimestamp) startTimestamp = timestamp;
            const progress = timestamp - startTimestamp;
            const percentage = Math.min(progress / duration, 1);

            const easedProgress = easeOutCubic(percentage);

            const currentValue = startValue + (diff * easedProgress);

            setDisplayValue(format(currentValue));

            if (progress < duration) {
                animationRef.current = requestAnimationFrame(step);
            } else {
                // Ensure exact final value is set
                setDisplayValue(format(targetValue));
                prevValueRef.current = targetValue;
                setIsAnimating(false);
            }
        };

        // Cancel previous animation if component updates again rapidly
        if (animationRef.current) cancelAnimationFrame(animationRef.current);

        // Start new animation
        animationRef.current = requestAnimationFrame(step);

        return () => {
            if (animationRef.current) cancelAnimationFrame(animationRef.current);
        };
    }, [value, numericTarget, duration, format]);

    return (
        <span className={`animated-number ${isAnimating ? 'animating-glow' : ''} ${className}`}>
            {displayValue}
        </span>
    );
};

export default AnimatedNumber;
