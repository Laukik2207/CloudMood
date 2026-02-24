import React, { useMemo, useEffect, useState } from 'react';
import './TemperatureGraph.css';

const TemperatureGraph = ({ hourlyData, theme, isDay }) => {
    const [isLoaded, setIsLoaded] = useState(false);

    useEffect(() => {
        // Trigger the drawing animation shortly after mount
        setTimeout(() => setIsLoaded(true), 100);
    }, [hourlyData]);

    const { curvePath, fillPath } = useMemo(() => {
        if (!hourlyData || hourlyData.length === 0) return { curvePath: '', fillPath: '' };

        const temps = hourlyData.map(h => h.temp);
        const minTemp = Math.min(...temps);
        const maxTemp = Math.max(...temps);
        const range = Math.max(maxTemp - minTemp, 1);

        const svgWidth = 1000;
        const svgHeight = 60; // Increased height for deeper curve

        const count = hourlyData.length;
        const step = svgWidth / (count - 1);

        let pathObj = hourlyData.map((hour, idx) => {
            const x = idx * step;
            const normalizedY = ((hour.temp - minTemp) / range);
            const y = svgHeight - (normalizedY * svgHeight * 0.7) - (svgHeight * 0.15);
            return { x, y };
        });

        if (pathObj.length === 0) return { curvePath: '', fillPath: '' };

        let d = `M ${pathObj[0].x} ${pathObj[0].y}`;

        for (let i = 0; i < pathObj.length - 1; i++) {
            const p0 = pathObj[i];
            const p1 = pathObj[i + 1];

            const cp1x = p0.x + (step * 0.5);
            const cp1y = p0.y;
            const cp2x = p1.x - (step * 0.5);
            const cp2y = p1.y;

            d += ` C ${cp1x} ${cp1y}, ${cp2x} ${cp2y}, ${p1.x} ${p1.y}`;
        }

        // Create fill path (curve + close down to bottom corners)
        const fill = `${d} L ${svgWidth} ${svgHeight + 20} L 0 ${svgHeight + 20} Z`;

        return { curvePath: d, fillPath: fill };
    }, [hourlyData]);

    // Determine stroke color based on theme
    let strokeColor = "rgba(255,255,255,0.7)";
    let glowColor = "rgba(255, 255, 255, 0.1)";

    if (theme === 'sunny' && isDay) {
        strokeColor = "rgba(255, 193, 7, 0.8)";
        glowColor = "rgba(255, 193, 7, 0.15)";
    } else if (theme === 'storm') {
        strokeColor = "rgba(80, 160, 255, 0.8)";
        glowColor = "rgba(80, 160, 255, 0.15)";
    }

    return (
        <div className={`temp-graph-container ${isLoaded ? 'loaded' : ''}`}>
            <svg className="temp-svg" viewBox="0 0 1000 60" preserveAspectRatio="none">

                {/* Glow Fill Gradient */}
                <defs>
                    <linearGradient id="glowGrd" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor={glowColor} />
                        <stop offset="100%" stopColor="transparent" />
                    </linearGradient>
                </defs>

                <path
                    d={fillPath}
                    fill="url(#glowGrd)"
                    className="graph-fill"
                />

                {/* Glow Stroke */}
                <path
                    d={curvePath}
                    fill="none"
                    stroke={strokeColor}
                    strokeWidth="6"
                    strokeLinecap="round"
                    filter="blur(4px)"
                    className="graph-glow-line"
                    opacity="0.4"
                />

                {/* Main Stroke */}
                <path
                    d={curvePath}
                    fill="none"
                    stroke={strokeColor}
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    className="graph-main-line"
                />
            </svg>
        </div>
    );
};

export default TemperatureGraph;
