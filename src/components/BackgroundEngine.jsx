import React, { useState, useEffect } from 'react';
import './BackgroundEngine.css';
import {
    ClearDay, ClearNight,
    CloudyDay, CloudyNight,
    RainDay, RainNight,
    SnowDay, SnowNight,
    Thunderstorm
} from './WeatherEnvironments';

const WeatherLayers = ({ theme, isDay, opacity = 1 }) => {
    let EnvironmentSVG = null;

    if (theme === 'sunny') {
        EnvironmentSVG = isDay ? ClearDay : ClearNight;
    } else if (theme === 'clouds') {
        EnvironmentSVG = isDay ? CloudyDay : CloudyNight;
    } else if (theme === 'rain') {
        EnvironmentSVG = isDay ? RainDay : RainNight;
    } else if (theme === 'winter') {
        EnvironmentSVG = isDay ? SnowDay : SnowNight;
    } else if (theme === 'storm') {
        EnvironmentSVG = Thunderstorm;
    } else {
        EnvironmentSVG = isDay ? ClearDay : ClearNight; // Fallback
    }

    return (
        <div className="weather-layer-container" style={{ opacity, transition: 'opacity 0.7s ease-in-out' }}>
            {EnvironmentSVG && <EnvironmentSVG />}
            {/* Added a soft diffusion overlay (Layer 3) */}
            <div className={`environment-overlay ${theme}-${isDay ? 'day' : 'night'}-overlay`}></div>
        </div>
    );
};

const BackgroundEngine = ({ theme, isDay }) => {
    const [layers, setLayers] = useState([{ theme, isDay, id: Date.now() }]);

    useEffect(() => {
        // When theme/day changes, add a new layer to the stack to trigger CSS crossfade
        const latest = layers[layers.length - 1];
        if (latest.theme !== theme || latest.isDay !== isDay) {
            setLayers(prev => [...prev, { theme, isDay, id: Date.now() }]);

            // Remove the old layer after the crossfade duration (1.5s)
            setTimeout(() => {
                setLayers(prev => {
                    // Only keep the most recent one to prevent memory leaks if spammed
                    return [prev[prev.length - 1]];
                });
            }, 1500);
        }
    }, [theme, isDay]);

    const currentThemeStr = `${theme}-${isDay ? 'day' : 'night'}`;

    return (
        <div className={`background-engine ${currentThemeStr}`}>
            {layers.map((layer, index) => {
                // Newest layer is fully opaque, older layers fade out
                const isLatest = index === layers.length - 1;
                return (
                    <WeatherLayers
                        key={layer.id}
                        theme={layer.theme}
                        isDay={layer.isDay}
                        opacity={isLatest ? 1 : 0}
                    />
                );
            })}
        </div>
    );
};

export default BackgroundEngine;
