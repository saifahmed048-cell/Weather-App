import { state } from "./script.js";
import { weatherCodeIcons, weatherBackgrounds, weatherCodes } from "./weather-code-icons.js";

// selecting elements
export const inputEl = document.querySelector(".text-input");
export const searchIcon = document.querySelector(".search-icon");
export const gearIcon = document.querySelector(".gear-icon");
export const dropdownEl = document.querySelector(".dropdown");
export const fahrenheitBtn = document.querySelector(".unit-F");
export const celciusBtn = document.querySelector(".unit-C");
const container = document.querySelector(".container");
const spinner = document.querySelector(".spinner");
const weatherContents = document.querySelector(".weather-contents");
const weeklyForecastContainer = document.querySelector(".weekly-forecast-cards-parent");
const hourlyForecastContainer = document.querySelector(".hourly-forecast-cards-parent");
const weatherContainer = document.querySelector(".weather");
const mainEl = document.querySelector(".main");



// set body background

const setBodyColor = function (weatherCode, isDay) {
    if (!isDay && [0, 1, 2, 3].includes(weatherCode)) {
        return "#191f25";  // Night
    }

    if ([0, 1].includes(weatherCode)) return "#397FB5"; // Clear
    if ([2, 3].includes(weatherCode)) return "#45748f"; // Cloudy
    if ([45, 48].includes(weatherCode)) return "#657078"; // Fog

    if ([51, 53, 55, 56, 57].includes(weatherCode)) {
        return "#6e7d7c"; // Drizzle #657776"
    }

    if ([61, 63, 65, 66, 67, 80, 81, 82].includes(weatherCode)) {
        return "#526875"; // Rain
    }

    if ([71, 73, 75, 77, 85, 86].includes(weatherCode)) {
        return "#C69D91"; // Snow
    }

    if ([95, 96, 97, 99].includes(weatherCode)) {
        return "#34414F"; // Thunderstorm
    }

    return "#344F60"; // Default
}

// set background image

export const setBackground = function (weatherCode, isDay) {

    document.body.style.backgroundColor = setBodyColor(weatherCode, isDay); // Set body color based on weather

    let backgroundImage;

    if (isDay && [0, 1].includes(weatherCode)) { // day and clear sky
        backgroundImage = "clearSky.jpg";
    }

    else if (isDay && [2, 3].includes(weatherCode)) { // day and cloudy sky
        backgroundImage = "overcast.jpg";
    }

    else if (!isDay && [0, 1, 2, 3].includes(weatherCode)) { // night and clear or cloudy sky
        backgroundImage = "nightSky.jpg";
    }

    else {
        backgroundImage = weatherBackgrounds[weatherCode] || "overcast.jpg";
    }

    container.style.backgroundImage = `linear-gradient(rgba(0, 0, 0, 0.30), rgba(0, 0, 0, 0.20)), url(assets/${backgroundImage})`;
    container.style.backgroundSize = "cover";
    container.style.backgroundPosition = "center";
    container.style.backgroundRepeat = "no-repeat";
};

// set cloud icons

const setCloudIcons = function (weatherCode, isDay) {
    if (isDay === 0 && [0, 1].includes(weatherCode)) {      // night and clear sky
        return "assets/weather-icons/moon.svg";
    }

    if (isDay === 0 && weatherCode === 2) {
        return "assets/weather-icons/partly-cloudy-night.svg";     // night and partly cloudy
    }

    const icon = weatherCodeIcons[weatherCode] || "cloudy.svg";
    return `assets/weather-icons/${icon}`;
};

// display and remove loading spinner

export const displaySpinner = function () {
    container.style.background = "#1C1C1E";

    spinner.classList.remove("hidden");
    weatherContents.classList.add("hidden");
};

export const removeSpinner = function () {
    spinner.classList.add("hidden");
    weatherContents.classList.remove("hidden");
    searchIcon.classList.remove("hidden");
    gearIcon.classList.remove("hidden");
    mainEl.classList.remove("hidden");
};

// render weather details (eg - humidity, temp, sunrise etc)

export const renderWeatherDetails = function (cityName, currentWeatherData, weeklyData, hourlyData) {
    // empty inner html 
    weatherContainer.innerHTML = "";

    //generate markup and insert
    const sunriseTime = new Date(weeklyData.sunrise[0]).toLocaleTimeString("en-US", {
        hour: "numeric",
        minute: "2-digit",
        hour12: true,
    });

    const sunsetTime = new Date(weeklyData.sunset[0]).toLocaleTimeString("en-US", {
        hour: "numeric",
        minute: "2-digit",
        hour12: true,
    });

    let generateMarkup = "";

    generateMarkup += `
        <div class="location-info">
                <img class="location-icon" src="assets/locationicon.svg" alt="location-icon">
                <p>${cityName}</p>
            </div>

            <div class="temperature-info">
                <p class="temp-number">${state.unit === "F" ? (currentWeatherData.temperature_2m * 9 / 5 + 32).toFixed(1) : currentWeatherData.temperature_2m}<span class="temp-deg"> &deg;<span class="temp-celcius"> ${state.unit}</span></span></p>
                <img class="big-cloud-icon" src=${setCloudIcons(currentWeatherData.weather_code, currentWeatherData.is_day)} alt="cloud-icon">
            </div>

            <div class="weather-details">
                <div class="feels-like">
                    <p>${weatherCodes[currentWeatherData.weather_code]}</p>
                </div>

                <div class="weather-info">
                    <div class="humidity">
                        <img class="humidity-svg" src="assets/humidity.svg" alt="">
                        <p>Humidity: ${currentWeatherData.relative_humidity_2m}%</p>
                    </div>
                    <div class="wind-speed">
                        <img class="wind-speed-svg" src="assets/windy.svg" alt="">
                        <p>${currentWeatherData.wind_speed_10m} km/h</p>
                    </div>
                    <div class="temp-high">
                        <img class="temp-high-svg" src="assets/hightemp.svg" alt="">
                        <p><span class="hi">HI</span>${state.unit === "F" ? (weeklyData.temperature_2m_max[0] * 9 / 5 + 32).toFixed(1) : weeklyData.temperature_2m_max[0]}&deg; ${state.unit}</p>
                    </div>
                    <div class="temp-low">
                        <img class="temp-low-svg" src="assets/lowtemp.svg" alt="">
                        <p><span class="lo">LO</span>${state.unit === "F" ? (weeklyData.temperature_2m_min[0] * 9 / 5 + 32).toFixed(1) : weeklyData.temperature_2m_min[0]}&deg; ${state.unit}</p>
                    </div>
                </div>
            </div>

            <div class="border"></div>

            <div class="others-weather-details">
                <div class="sunrise others">
                    <img class="sunrise-svg svg-other" src="assets/sunrise.svg" alt="">
                    <div>
                        <p>Sunrise</p>
                        <p>${sunriseTime}</p>
                    </div>
                </div>
                <div class="sunset others">
                    <img class="sunset-svg svg-other" src="assets/sunset.svg" alt="">
                    <div>
                        <p>Sunset</p>
                        <p>${sunsetTime}</p>
                    </div>
                </div>
                <div class="others cloudiness">
                    <img class="air-pressure-svg svg-other" src="assets/cloudiness.svg" alt="">
                    <div>
                        <p>Cloudiness</p>
                        <p>${currentWeatherData.cloud_cover} %</p>
                    </div>
                </div>
                <div class="others uv-index">
                    <img class="air-pressure-svg svg-other" src="assets/unindex.svg" alt="">
                    <div>
                        <p>UV Index</p>
                        <p>${weeklyData.uv_index_max[0]}</p>
                    </div>
                </div>
                <div class="others visibility">
                    <img class="air-pressure-svg svg-other" src="assets/visibility.svg" alt="">
                    <div>
                        <p>Visibility</p>
                        <p>${(hourlyData.visibility[0] / 1000).toFixed(1)} km</p>
                    </div>
                </div>
                <div class="others rain-probability">
                    <img class="air-pressure-svg svg-other" src="assets/umbrella.svg" alt="">
                    <div>
                        <p>Rainfall</p>
                        <p>${currentWeatherData.rain} mm</p>
                    </div>
                </div>
            </div>
            `;

    weatherContainer.insertAdjacentHTML("afterbegin", generateMarkup);
};

// render daily forecast cards

export const renderDailyForecast = function (weeklyData) {
    //empty inner html 
    weeklyForecastContainer.innerHTML = "";

    // generate markup and insert
    const days = weeklyData.time.map(date => new Date(date + "T00:00").toLocaleDateString("en-US", { weekday: "short" }));

    let generateMarkup = "";

    for (let i = 0; i < 7; i++) {
        generateMarkup += `<div class="weekly-forecast-card">
            <p>${days[i]}</p>
            <img class="cloud-icon" src=${setCloudIcons(weeklyData.weather_code[i])} alt="cloud-pic">
            <p class="temp-num">${state.unit === "F" ? (weeklyData.temperature_2m_max[i] * 9 / 5 + 32).toFixed(1) : weeklyData.temperature_2m_max[i]}&deg; ${state.unit}</p>
            <p>${state.unit === "F" ? (weeklyData.temperature_2m_min[i] * 9 / 5 + 32).toFixed(1) : weeklyData.temperature_2m_min[i]}&deg; ${state.unit}</p>
        </div>`;
    }

    weeklyForecastContainer.insertAdjacentHTML("afterbegin", generateMarkup);
};

// render hourly forecast cards

export const renderHourlyForecast = function (hourlyData) {
    //empty inner html
    hourlyForecastContainer.innerHTML = "";

    //generate markup and insert
    const time = hourlyData.time.map(time => new Date(time).toLocaleTimeString("en-US", {
        hour: "numeric",
        hour12: true,
    }));

    let generateMarkup = "";

    for (let i = 0; i < 24; i++) {
        generateMarkup += `<div class="hourly-forecast-card">
            <p class="time">${time[i]}</p>
            <img class="temperature-icons" src=${setCloudIcons(hourlyData.weather_code[i], hourlyData.is_day[i])} alt="temperature-icons">
            <p>${state.unit === "F" ? (hourlyData.temperature_2m[i] * 9 / 5 + 32).toFixed(1) : hourlyData.temperature_2m[i]}&deg; ${state.unit}</p>
        </div>`;

        i += 1;
    }

    hourlyForecastContainer.insertAdjacentHTML("afterbegin", generateMarkup);
};

// render error message

export const renderError = function (message) {
    spinner.classList.add("hidden");
    weatherContents.classList.remove("hidden");
    searchIcon.classList.remove("hidden");
    gearIcon.classList.remove("hidden");
    mainEl.classList.add("hidden");

    weatherContainer.innerHTML = `<div class="error-message"><p>${message}</p></div>`;
};

///////////////////

// get user coordinates 

export const getCoordinates = function () {
    return new Promise(function (resolve, reject) {
        navigator.geolocation.getCurrentPosition(function (position) {
            resolve(position.coords);

        }, function () {
            reject(new Error("Could not get your coordinates!"));
        });
    });
};

// fetch for weather data

export const getJSON = async function (url, errorMessage = "Something went wrong") {
    const response = await fetch(url);

    if (!response.ok) throw new Error(errorMessage);

    return await response.json();
};

// convert temperature to F or C

export const convertTemperature = function (e) {
    dropdownEl.classList.toggle("hidden");

    if (e.target.classList.contains("unit-F")) {
        state.unit = "F";

        renderHourlyForecast(state.hourlyWeatherData);
        renderDailyForecast(state.dailyWeatherData);
        renderWeatherDetails(state.cityName, state.currentWeatherData, state.dailyWeatherData, state.hourlyWeatherData);

        return;
    }

    if (e.target.classList.contains("unit-C")) {
        state.unit = "C";

        renderHourlyForecast(state.hourlyWeatherData);
        renderDailyForecast(state.dailyWeatherData);
        renderWeatherDetails(state.cityName, state.currentWeatherData, state.dailyWeatherData, state.hourlyWeatherData);

        return;
    }

    return;
};
