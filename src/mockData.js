export const weatherData = {
    storm: {
        location: "Brooklyn, New York, USA",
        date: "Friday, January 4",
        current: {
            temp: 16,
            condition: "Storm with Rain",
            wind: "2.4km/h",
            humidity: "70%",
        },
        hourly: [
            { time: "08:00", temp: 9 },
            { time: "09:00", temp: 12, active: true },
            { time: "10:00", temp: 8 },
            { time: "11:00", temp: 19 },
            { time: "12:00", temp: 25 },
            { time: "13:00", temp: 22 },
            { time: "14:00", temp: 18 },
            { time: "15:00", temp: 22 },
        ],
        forecast: [
            { day: "Friday", condition: "Cloudy with rain", tempRange: "18°" },
            { day: "Saturday", condition: "Sunny", tempRange: "28°" },
            { day: "Sunday", condition: "Rain", tempRange: "22°" },
            { day: "Monday", condition: "Rain with thunder", tempRange: "17°" },
            { day: "Tuesday", condition: "Snow", tempRange: "2°" },
            { day: "Wednesday", condition: "Cloudy with rain", tempRange: "12°" },
        ],
        theme: "storm"
    },
    winter: {
        location: "Chicago, Illinois, USA",
        date: "Thursday, December 21",
        current: {
            temp: -4,
            condition: "Winter",
            wind: "15.4 km/h",
            humidity: "72%",
        },
        hourly: [
            { time: "08:00", temp: -8 },
            { time: "09:00", temp: -5, active: true },
            { time: "10:00", temp: -5 },
            { time: "12:00", temp: -4 },
            { time: "13:00", temp: -4 },
            { time: "14:00", temp: -3 },
            { time: "15:00", temp: -3 },
        ],
        forecast: [
            { day: "Thursday", condition: "Snow", tempRange: "-4°" },
            { day: "Friday", condition: "Mostly cloudy", tempRange: "-2°" },
            { day: "Saturday", condition: "Partly cloudy", tempRange: "-1°" },
            { day: "Sunday", condition: "Cloudy", tempRange: "-2°" },
            { day: "Monday", condition: "Mostly sunny", tempRange: "0°" },
        ],
        theme: "winter"
    },
    sunny: {
        location: "Los Angeles, California, USA",
        date: "Saturday, June 15",
        current: {
            temp: 28,
            condition: "Sunny",
            wind: "5.0 km/h",
            humidity: "45%",
        },
        hourly: [
            { time: "08:00", temp: 22 },
            { time: "09:00", temp: 26, active: true },
            { time: "10:00", temp: 27 },
            { time: "12:00", temp: 37 },
            { time: "13:00", temp: 39 },
            { time: "14:00", temp: 27 },
            { time: "15:00", temp: 26 },
        ],
        forecast: [
            { day: "Saturday", condition: "Sunny", tempRange: "28°" },
            { day: "Sunday", condition: "Rain in sun", tempRange: "29°" },
            { day: "Monday", condition: "Partly cloudy", tempRange: "27°" },
            { day: "Tuesday", condition: "Cloudy rain", tempRange: "24°" },
            { day: "Wednesday", condition: "Sunny", tempRange: "30°" },
        ],
        theme: "sunny"
    }
};
