import React, { useState, useEffect } from 'react';
import './WeatherDashboard.css';
import { fetchWeatherData } from '../api';
import { MapPin, Search, Navigation, Loader2 } from 'lucide-react';
import TemperatureGraph from './TemperatureGraph';
import { BigWeatherIcon } from './WeatherIcons';
import RealTimeClock from './RealTimeClock';
import BackgroundEngine from './BackgroundEngine';
import AnimatedNumber from './AnimatedNumber';

const WeatherDashboard = () => {
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [searchCity, setSearchCity] = useState('');
    const [activeTheme, setActiveTheme] = useState('sunny'); // Default before load
    const [isTransitioning, setIsTransitioning] = useState(false);

    useEffect(() => {
        // Initial load for a default city
        handleSearch('New York');
    }, []);

    const handleSearch = async (cityToSearch) => {
        if (!cityToSearch.trim()) return;

        try {
            setLoading(true);
            setError('');
            const weatherData = await fetchWeatherData(cityToSearch);
            setData(weatherData);
            setActiveTheme(weatherData.theme);
            setSearchCity('');
        } catch (err) {
            setError('Could not find weather for that location.');
        } finally {
            setLoading(false);
        }
    };

    const onSearchSubmit = (e) => {
        e.preventDefault();
        handleSearch(searchCity);
    };

    if (loading && !data) {
        return (
            <div className="dashboard-wrapper theme-sunny">
                <div className="loading-state">
                    <Loader2 className="animate-spin mb-4" size={48} />
                    <p>Fetching weather data...</p>
                </div>
            </div>
        );
    }

    // Gentle transition state for the foreground content
    const contentStyle = {
        transform: `scale(${isTransitioning ? 0.98 : 1})`,
        transition: 'transform 0.3s cubic-bezier(0.2, 0.8, 0.2, 1), opacity 0.3s ease',
        opacity: isTransitioning ? 0.4 : 1
    };

    return (
        <div className="immersive-dashboard">
            <BackgroundEngine theme={activeTheme} isDay={data.isDay} />

            <div className={`dashboard-content ${isTransitioning ? 'transitioning' : ''}`} style={contentStyle}>
                {/* TOP BAR */}
                <header className="top-bar">
                    <RealTimeClock timezoneOffset={data.timezone} />

                    <form onSubmit={onSearchSubmit} className="glass-search-form">
                        <Search size={16} className="search-icon" />
                        <input
                            type="text"
                            placeholder="Search city..."
                            className="glass-search-input"
                            value={searchCity}
                            onChange={(e) => setSearchCity(e.target.value)}
                        />
                    </form>
                </header>

                {/* CENTER FOCUS (Main Temp & Conditions) */}
                <div className="center-focus">
                    <div className="huge-temp-container">
                        {/* The giant overlapping icon */}
                        <div className="bg-icon-wrapper">
                            <BigWeatherIcon type={activeTheme} />
                        </div>
                        <div className="huge-temp">
                            <AnimatedNumber
                                value={data.current.temp}
                                format={(v) => Math.round(v)}
                                duration={800}
                            />°
                        </div>
                    </div>

                    <div className="condition-text">{data.current.condition}</div>

                    <div className="location-group">
                        <Navigation size={14} className="nav-icon" />
                        <span className="city-name">{data.location}</span>
                    </div>

                    <div className="date-text">{data.date}</div>
                    {error && <div className="error-toast">{error}</div>}
                </div>

                {/* BOTTOM METRICS & TIMELINE */}
                <div className="bottom-section">

                    {/* Floating Glass Metric Panels */}
                    <div className="metrics-grid">
                        <div className="glass-metric-card">
                            <span className="metric-title">WIND</span>
                            <span className="metric-val">
                                <AnimatedNumber value={parseFloat(data.current.wind)} format={(v) => `${v.toFixed(1)} km/h`} />
                            </span>
                        </div>
                        <div className="glass-metric-card">
                            <span className="metric-title">HUMIDITY</span>
                            <span className="metric-val">
                                <AnimatedNumber value={parseFloat(data.current.humidity)} format={(v) => `${Math.round(v)}%`} />
                            </span>
                        </div>
                        <div className="glass-metric-card">
                            <span className="metric-title">FEELS LIKE</span>
                            <span className="metric-val">
                                <AnimatedNumber value={parseFloat(data.current.feelsLike)} format={(v) => `${Math.round(v)}°`} />
                            </span>
                        </div>
                        <div className="glass-metric-card">
                            <span className="metric-title">PRESSURE</span>
                            <span className="metric-val">
                                <AnimatedNumber value={parseFloat(data.current.pressure)} format={(v) => `${Math.round(v)} hPa`} />
                            </span>
                        </div>
                        <div className="glass-metric-card">
                            <span className="metric-title">VISIBILITY</span>
                            <span className="metric-val">
                                <AnimatedNumber value={parseFloat(data.current.visibility)} format={(v) => `${v.toFixed(1)} km`} />
                            </span>
                        </div>
                        <div className="glass-metric-card">
                            <div className="sun-times">
                                <div><span className="metric-title">SUNRISE</span> <span className="metric-val small-val">{data.current.sunrise}</span></div>
                                <div><span className="metric-title">SUNSET</span> <span className="metric-val small-val">{data.current.sunset}</span></div>
                            </div>
                        </div>
                    </div>

                    {/* Timeline Graph */}
                    <div className="timeline-container glass-panel">
                        <div className="timeline-header">24-HOUR FORECAST</div>
                        <div className="hourly-forecast-wrapper">
                            <TemperatureGraph hourlyData={data.hourly} theme={activeTheme} isDay={data.isDay} />
                            <div className="hourly-ticks">
                                {data.hourly.map((hour, idx) => (
                                    <div key={idx} className={`hour-tick ${hour.active ? 'active' : ''}`}>
                                        <div className="hour-temp">{hour.temp}°</div>
                                        {hour.active && <div className="active-dot"></div>}
                                        {!hour.active && <div className="inactive-dot"></div>}
                                        <div className="hour-time">{hour.time}</div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
};

export default WeatherDashboard;
