const API_KEY = '0fb53f806200975baa426a98f0bd9880';
const BASE_URL = 'https://api.openweathermap.org/data/2.5';

// Map OpenWeather conditions to our visual themes
function determineTheme(weatherId) {
    // https://openweathermap.org/weather-conditions
    if (weatherId >= 200 && weatherId < 300) return 'storm'; // Thunderstorm
    if (weatherId >= 300 && weatherId < 600) return 'rain'; // Drizzle / Rain
    if (weatherId >= 600 && weatherId < 700) return 'winter'; // Snow
    if (weatherId >= 700 && weatherId < 800) return 'clouds'; // Atmosphere (Fog/Mist)
    if (weatherId === 800) return 'sunny'; // Clear
    if (weatherId > 800) return 'clouds'; // Clouds

    return 'sunny'; // Fallback
}

// Convert Unix timestamp to readable time (e.g., "14:00")
function formatTime(unixTime, timezoneOffset) {
    const date = new Date((unixTime + timezoneOffset) * 1000);
    let hours = date.getUTCHours().toString().padStart(2, '0');
    let mins = date.getUTCMinutes().toString().padStart(2, '0');
    return `${hours}:${mins}`;
}

// Format full date (e.g., "Friday, January 4")
function formatDate(unixTime, timezoneOffset) {
    const date = new Date((unixTime + timezoneOffset) * 1000);
    const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
    return `${days[date.getUTCDay()]}, ${months[date.getUTCMonth()]} ${date.getUTCDate()}`;
}

// Get day name (e.g., "Monday")
function getDayName(unixTime, timezoneOffset) {
    const date = new Date((unixTime + timezoneOffset) * 1000);
    const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    return days[date.getUTCDay()];
}


export async function fetchWeatherData(city) {
    try {
        // 1. Fetch Current Weather
        const currentRes = await fetch(`${BASE_URL}/weather?q=${city}&units=metric&appid=${API_KEY}`);
        if (!currentRes.ok) throw new Error('City not found');
        const currentData = await currentRes.json();

        // 2. Fetch Forecast (5 day / 3 hour API)
        const forecastRes = await fetch(`${BASE_URL}/forecast?q=${city}&units=metric&appid=${API_KEY}`);
        if (!forecastRes.ok) throw new Error('Forecast not found');
        const forecastData = await forecastRes.json();

        const timezone = currentData.timezone;

        // --- Transform data to match our UI state format ---

        // Get the next 8 3-hour blocks for the temperature graph
        const hourlyPoints = forecastData.list.slice(0, 8).map((item, idx) => ({
            time: formatTime(item.dt, timezone),
            temp: Math.round(item.main.temp),
            active: idx === 1 // Highlight the second point as "current/near future" like the design
        }));

        // Group the 5-day forecast by day
        // The API returns data every 3 hours. We'll pick one reading per day (e.g., around noon) to represent that day.
        const dailyForecasts = [];
        const seenDays = new Set();

        for (let item of forecastData.list) {
            const dayName = getDayName(item.dt, timezone);
            if (!seenDays.has(dayName) && dailyForecasts.length < 5) {
                // Simple daily aggregation: Just grab the first reading we see for a new day
                dailyForecasts.push({
                    day: dayName,
                    condition: item.weather[0].description.charAt(0).toUpperCase() + item.weather[0].description.slice(1),
                    tempRange: `${Math.round(item.main.temp)}°`
                });
                seenDays.add(dayName);
            }
        }

        // Calculate if it's currently day or night
        const now = Date.now() / 1000;
        const isDay = now >= currentData.sys.sunrise && now < currentData.sys.sunset;

        return {
            location: `${currentData.name}, ${currentData.sys.country}`,
            date: formatDate(currentData.dt, timezone),
            current: {
                temp: Math.round(currentData.main.temp),
                condition: currentData.weather[0].main,
                wind: `${(currentData.wind.speed * 3.6).toFixed(1)} km/h`, // Convert m/s to km/h
                humidity: `${currentData.main.humidity}%`,
                feelsLike: `${Math.round(currentData.main.feels_like)}°`,
                pressure: `${currentData.main.pressure} hPa`,
                visibility: `${(currentData.visibility / 1000).toFixed(1)} km`,
                sunrise: formatTime(currentData.sys.sunrise, timezone),
                sunset: formatTime(currentData.sys.sunset, timezone),
                iconId: currentData.weather[0].id
            },
            hourly: hourlyPoints,
            forecast: dailyForecasts,
            theme: determineTheme(currentData.weather[0].id),
            isDay: isDay,
            timezone: timezone
        };

    } catch (error) {
        console.error("Error fetching weather:", error);
        throw error;
    }
}
