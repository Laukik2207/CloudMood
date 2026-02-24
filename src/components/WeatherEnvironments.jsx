import React from 'react';

const SvgBase = ({ children }) => (
    <svg
        width="100%"
        height="100%"
        viewBox="0 0 1000 1000"
        preserveAspectRatio="xMidYMid slice"
        xmlns="http://www.w3.org/2000/svg"
        style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', pointerEvents: 'none' }}
    >
        {children}
    </svg>
);

/* --- SHARED ELEMENTS --- */
const SunGlow = () => (
    <g className="sun-group">
        <circle cx="250" cy="300" r="180" fill="url(#sunGlow)" opacity="0.6" />
        <circle cx="250" cy="300" r="100" fill="#fff" opacity="0.9" filter="blur(4px)" />
        <defs>
            <radialGradient id="sunGlow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#fff9e6" stopOpacity="0.8" />
                <stop offset="40%" stopColor="#ffebb3" stopOpacity="0.5" />
                <stop offset="100%" stopColor="#ffdf80" stopOpacity="0" />
            </radialGradient>
        </defs>
    </g>
);

const MoonDraw = () => (
    <g className="moon-group">
        <circle cx="750" cy="250" r="140" fill="url(#moonGlow)" opacity="0.4" />
        <circle cx="750" cy="250" r="80" fill="#e2e8f0" filter="blur(1px)" />
        {/* Subtle craters */}
        <circle cx="720" cy="220" r="15" fill="#cbd5e1" opacity="0.3" filter="blur(2px)" />
        <circle cx="770" cy="280" r="25" fill="#cbd5e1" opacity="0.2" filter="blur(2px)" />
        <circle cx="780" cy="210" r="10" fill="#cbd5e1" opacity="0.3" filter="blur(1px)" />
        <defs>
            <radialGradient id="moonGlow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#f1f5f9" stopOpacity="0.6" />
                <stop offset="100%" stopColor="#94a3b8" stopOpacity="0" />
            </radialGradient>
        </defs>
    </g>
);

const SoftClouds = ({ opacity = 0.5, yOffset = 0 }) => (
    <g opacity={opacity} transform={`translate(0, ${yOffset})`}>
        <g className="cloud-drift">
            <path d="M-100 800 Q150 700 350 780 T800 700 T1200 800 L1200 1100 L-100 1100 Z" fill="url(#cloudGrad1)" />
            <path d="M-50 900 Q200 820 450 880 T900 850 T1250 950 L1250 1100 L-50 1100 Z" fill="url(#cloudGrad2)" />
        </g>
        <defs>
            <linearGradient id="cloudGrad1" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#ffffff" stopOpacity="0.15" />
                <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="cloudGrad2" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#ffffff" stopOpacity="0.25" />
                <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
            </linearGradient>
        </defs>
    </g>
);

const StarCluster = () => (
    <g className="star-twinkle">
        <circle cx="150" cy="150" r="2" fill="#fff" opacity="0.8" />
        <circle cx="300" cy="100" r="1.5" fill="#e2e8f0" opacity="0.6" />
        <circle cx="450" cy="250" r="2.5" fill="#fff" opacity="0.9" />
        <circle cx="600" cy="120" r="1" fill="#fff" opacity="0.5" />
        <circle cx="850" cy="180" r="2" fill="#e2e8f0" opacity="0.7" />
        <circle cx="100" cy="400" r="1.5" fill="#fff" opacity="0.4" />
        <circle cx="900" cy="350" r="2.5" fill="#fff" opacity="0.8" />
        <circle cx="500" cy="50" r="1.5" fill="#fff" opacity="0.6" />
    </g>
);

const RainStreaks = () => (
    <g className="rain-fall">
        <path d="M300 0 L250 1000" stroke="#fff" strokeWidth="1.5" strokeDasharray="100 600" opacity="0.3" />
        <path d="M500 -200 L450 1000" stroke="#fff" strokeWidth="1" strokeDasharray="80 500" opacity="0.2" />
        <path d="M700 -100 L650 1000" stroke="#fff" strokeWidth="2" strokeDasharray="120 700" opacity="0.4" />
        <path d="M900 -300 L850 1000" stroke="#fff" strokeWidth="1.5" strokeDasharray="90 800" opacity="0.25" />
        <path d="M100 -150 L50 1000" stroke="#fff" strokeWidth="1" strokeDasharray="60 400" opacity="0.2" />
    </g>
);

const SnowDrift = () => (
    <g className="snow-fall">
        <circle cx="200" cy="0" r="4" fill="#fff" opacity="0.8" />
        <circle cx="450" cy="-200" r="6" fill="#fff" opacity="0.6" filter="blur(1px)" />
        <circle cx="700" cy="-100" r="3" fill="#fff" opacity="0.9" />
        <circle cx="900" cy="-300" r="5" fill="#fff" opacity="0.7" filter="blur(0.5px)" />
        <circle cx="350" cy="-400" r="4" fill="#fff" opacity="0.8" />
        <circle cx="800" cy="-500" r="7" fill="#fff" opacity="0.5" filter="blur(2px)" />
    </g>
);

const Lightning = () => (
    <g className="lightning-flash-svg">
        <path d="M400 -100 L600 300 L500 350 L700 800 L300 250 L450 200 Z" fill="#fff" opacity="0" />
        <circle cx="500" cy="200" r="600" fill="url(#lightningGlow)" opacity="0" className="flash-glow" />
        <defs>
            <radialGradient id="lightningGlow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#fff" stopOpacity="0.4" />
                <stop offset="100%" stopColor="#fff" stopOpacity="0" />
            </radialGradient>
        </defs>
    </g>
);


/* --- WEATHER ENVIRONMENTS --- */

export const ClearDay = () => (
    <SvgBase>
        <SunGlow />
        <SoftClouds opacity={0.3} yOffset={50} />
    </SvgBase>
);

export const ClearNight = () => (
    <SvgBase>
        <StarCluster />
        <MoonDraw />
        <SoftClouds opacity={0.15} yOffset={100} />
    </SvgBase>
);

export const CloudyDay = () => (
    <SvgBase>
        {/* Diffused sun behind clouds */}
        <g opacity="0.4" transform="translate(100, -100)"><SunGlow /></g>
        <SoftClouds opacity={0.6} yOffset={-100} />
        <SoftClouds opacity={0.8} yOffset={50} />
    </SvgBase>
);

export const CloudyNight = () => (
    <SvgBase>
        <g opacity="0.5"><StarCluster /></g>
        <g opacity="0.7" transform="translate(-100, 50)"><MoonDraw /></g>
        <SoftClouds opacity={0.4} yOffset={-150} />
        <SoftClouds opacity={0.6} yOffset={20} />
    </SvgBase>
);

export const RainDay = () => (
    <SvgBase>
        <SoftClouds opacity={0.8} yOffset={-200} />
        <RainStreaks />
        <SoftClouds opacity={0.9} yOffset={100} />
    </SvgBase>
);

export const RainNight = () => (
    <SvgBase>
        <g opacity="0.4" transform="translate(-100, 50)"><MoonDraw /></g>
        <SoftClouds opacity={0.5} yOffset={-200} />
        <RainStreaks />
        <SoftClouds opacity={0.7} yOffset={100} />
    </SvgBase>
);

export const SnowDay = () => (
    <SvgBase>
        <g opacity="0.2" transform="translate(100, -100)"><SunGlow /></g>
        <SoftClouds opacity={0.5} yOffset={-50} />
        <SnowDrift />
        <SoftClouds opacity={0.9} yOffset={150} />
    </SvgBase>
);

export const SnowNight = () => (
    <SvgBase>
        <g opacity="0.6" transform="translate(-100, 50)"><MoonDraw /></g>
        <SoftClouds opacity={0.3} yOffset={-50} />
        <SnowDrift />
        <SoftClouds opacity={0.6} yOffset={150} />
    </SvgBase>
);

export const Thunderstorm = () => (
    <SvgBase>
        <Lightning />
        <SoftClouds opacity={0.6} yOffset={-250} />
        <RainStreaks />
        <SoftClouds opacity={0.9} yOffset={50} />
    </SvgBase>
);
