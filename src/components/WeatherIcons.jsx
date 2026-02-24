import React from 'react';
import './WeatherIcons.css';
import { Cloud, CloudRain, CloudLightning, Sun, CloudFog, CloudSnow } from 'lucide-react';

// Generates the big animated artwork for the center of the dashboard
export const BigWeatherIcon = ({ type }) => {
    if (type === 'storm') {
        return (
            <div className="big-icon-container">
                <div className="dark-cloud-base"></div>
                <div className="lightning-bolt"></div>
                <div className="glow-behind-storm"></div>
                <div className="rain-drops multi-drop"></div>
            </div>
        );
    }

    if (type === 'winter') {
        return (
            <div className="big-icon-container">
                <div className="cloud-base"></div>
                <div className="snow-flakes">
                    {[...Array(20)].map((_, i) => (
                        <div key={i} className="flake" style={{ left: `${Math.random() * 100}%`, animationDelay: `${Math.random() * 2}s` }}></div>
                    ))}
                </div>
                <div className="glow-behind-winter"></div>
            </div>
        );
    }

    if (type === 'sunny') {
        return (
            <div className="big-icon-container">
                <div className="big-sun"></div>
                <div className="sun-rays"></div>
                <div className="glow-behind-sun"></div>
            </div>
        );
    }

    return null;
};

// Maps a string condition to a small shiny icon for the side list
export const SmallWeatherIcon = ({ condition }) => {
    const cond = condition.toLowerCase();

    if (cond.includes('storm') || cond.includes('thunder')) {
        return (
            <div className="small-icon bg-storm">
                <CloudLightning size={16} color="white" />
            </div>
        );
    }
    if (cond.includes('snow') || cond.includes('winter')) {
        return (
            <div className="small-icon bg-winter">
                <CloudSnow size={16} color="white" />
            </div>
        );
    }
    if (cond.includes('rain') || cond.includes('drop')) {
        return (
            <div className="small-icon bg-rain">
                <CloudRain size={16} color="white" />
            </div>
        );
    }
    if (cond.includes('cloud')) {
        return (
            <div className="small-icon bg-cloud">
                <Cloud size={16} color="white" />
            </div>
        );
    }
    if (cond.includes('sun') || cond.includes('clear')) {
        return (
            <div className="small-icon bg-sun">
                <Sun size={16} color="white" />
            </div>
        );
    }

    return (
        <div className="small-icon bg-cloud">
            <CloudFog size={16} color="white" />
        </div>
    );
};
