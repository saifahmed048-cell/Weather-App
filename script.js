// import elements
import { inputEl, searchIcon, gearIcon, dropdownEl, fahrenheitBtn, celciusBtn } from "./helper.js";

// import functions
import { setBackground, displaySpinner, removeSpinner, renderWeatherDetails, renderDailyForecast, renderHourlyForecast, renderError, getCoordinates, getJSON, convertTemperature } from "./helper.js";




// put weather data in this object

export const state = {
    currentWeatherData: [],
    dailyWeatherData: [],
    hourlyWeatherData: [],
    cityName: [],
    unit: "C",
};

// display weather contents

const displayWeatherContents = async function () {
    try {
        displaySpinner();

        const coords = await getCoordinates();

        const [cityData, weatherData] = await Promise.all([
            getJSON(`https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${coords.latitude}&longitude=${coords.longitude}&localityLanguage=en`),

            getJSON(`https://api.open-meteo.com/v1/forecast?latitude=${coords.latitude}&longitude=${coords.longitude}&daily=sunrise,sunset,weather_code,uv_index_max,temperature_2m_max,temperature_2m_min&hourly=temperature_2m,is_day,rain,visibility,weather_code,cloud_cover,&current=temperature_2m,weather_code,is_day,cloud_cover,rain,relative_humidity_2m,wind_speed_10m,precipitation&timezone=auto&forecast_hours=24`, "Could not get information for your location"),
        ]);

        state.dailyWeatherData = weatherData.daily;
        state.hourlyWeatherData = weatherData.hourly;
        state.currentWeatherData = weatherData.current;
        state.cityName = cityData.city;

        removeSpinner();

        setBackground(weatherData.current.weather_code, weatherData.current.is_day);

        renderDailyForecast(weatherData.daily);

        renderHourlyForecast(weatherData.hourly);

        renderWeatherDetails(cityData.city, weatherData.current, weatherData.daily, weatherData.hourly);

    } catch (err) {
        renderError(err.message);
    }
};

displayWeatherContents();

// display weather contents based on search input

const displayWeatherOnSearch = async function (cityName) {
    try {
        displaySpinner();

        const geoApiResponse = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${cityName}&count=10&language=en&format=json`);

        if (!geoApiResponse.ok) throw new Error("Something went wrong");

        const coordinatesData = await geoApiResponse.json();

        if (!coordinatesData.results) throw new Error("No matching cities found");

        const { latitude, longitude, name } = coordinatesData.results[0];

        const weatherData = await getJSON(`https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&daily=sunrise,sunset,weather_code,uv_index_max,temperature_2m_max,temperature_2m_min&hourly=temperature_2m,is_day,rain,visibility,weather_code,cloud_cover,&current=temperature_2m,weather_code,is_day,cloud_cover,rain,relative_humidity_2m,wind_speed_10m,precipitation&timezone=auto&forecast_hours=24`, "Could not get information for your location");

        state.dailyWeatherData = weatherData.daily;
        state.hourlyWeatherData = weatherData.hourly;
        state.currentWeatherData = weatherData.current;
        state.cityName = name;

        removeSpinner();

        setBackground(weatherData.current.weather_code, weatherData.current.is_day);

        renderDailyForecast(weatherData.daily);

        renderHourlyForecast(weatherData.hourly);

        renderWeatherDetails(name, weatherData.current, weatherData.daily, weatherData.hourly);

    } catch (err) {
        renderError(err.message);
    }
};

// event handler for search icon

searchIcon.addEventListener("click", function () {
    searchIcon.style.opacity = "0";

    inputEl.classList.remove("hidden");
    inputEl.focus();
});

inputEl.addEventListener("keydown", function (e) {
    if (e.key !== "Enter") return;

    const cityName = inputEl.value.trim();
    if (!cityName) return;

    displayWeatherOnSearch(cityName);
    inputEl.classList.add("hidden");
    searchIcon.style.opacity = "1";
});

// event handler for gear icon

gearIcon.addEventListener("click", function () {
    dropdownEl.classList.toggle("hidden");
});

fahrenheitBtn.addEventListener("click", convertTemperature);
celciusBtn.addEventListener("click", convertTemperature);



