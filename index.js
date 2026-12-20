import { apiKey } from './config.js'
const weatherForm = document.querySelector(`.weatherForm`);
const cityInput = document.querySelector(`.cityInput`);
const card = document.querySelector(`.card`);
const bgvideo = document.querySelector('.video');


weatherForm.addEventListener("submit", async event => {

    event.preventDefault();

    const city = cityInput.value;
    if (city) {
        const weatherData = await getWeatherData(city);
        displayWeatherInfo(weatherData);
    } else {
        displayError("Please Enter a City!");
    }
});

async function getWeatherData(city) {

    try {
        const apiUrl1 = `https://api.openweathermap.org/geo/1.0/direct?q=${city}&limit=1&appid=${apiKey}`;
        const response1 = await fetch(apiUrl1);

        if (!response1.ok) {
            throw new Error("Couldn't fetch data!");
        }

        const geoData = await response1.json();

        if (geoData.length === 0) {
            throw new Error("City not Found!");
        }

        const { lat, lon } = geoData[0];
        const apiUrl2 = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${apiKey}&units=metric`;
        const response2 = await fetch(apiUrl2);

        if (!response2.ok) {
            throw new Error("Couldn't fetch data!");
        }

        return await response2.json();

    } catch (error) {
        displayError(error.message);
        return null;
    }
}

function displayWeatherInfo(data) {

    const { name: city,
        main: { temp, humidity } = {},
        weather: [{ description, id, icon }] = [],
        timezone
    } = data;

    card.textContent = "";
    card.style.display = "flex";

    const timeDisplay = document.createElement("p");
    const cityDisplay = document.createElement("h1");
    const tempDisplay = document.createElement("p");
    const humidityDisplay = document.createElement("p");
    const descDisplay = document.createElement("p");
    const weatherEmoji = document.createElement("p");


    timeDisplay.textContent = getLocalTime(timezone);
    cityDisplay.textContent = city;
    tempDisplay.textContent = `${temp}°C`;
    humidityDisplay.textContent = `Humidity: ${humidity}%`;
    descDisplay.textContent = description;
    weatherEmoji.textContent = getWeatherEmojiAndBackground(id, icon);

    timeDisplay.classList.add("timeDisplay");
    cityDisplay.classList.add("cityDisplay");
    tempDisplay.classList.add("tempDisplay");
    humidityDisplay.classList.add("humidityDisplay");
    descDisplay.classList.add("descDisplay");
    weatherEmoji.classList.add("weatherEmoji");

    card.appendChild(timeDisplay);
    card.appendChild(cityDisplay);
    card.appendChild(tempDisplay);
    card.appendChild(humidityDisplay);
    card.appendChild(descDisplay);
    card.appendChild(weatherEmoji);
}

function getWeatherEmojiAndBackground(weatherId, icon) {
    let emoji = "❓";
    const isNight = icon && icon.includes("n");

    switch (true) {
        case (weatherId >= 200 && weatherId < 300):
            emoji = "⛈️";
            bgvideo.src = `../Weather/rainy.mp4`;
            break;

        case (weatherId >= 300 && weatherId < 600):
            emoji = "🌧️";
            bgvideo.src = `../Weather/rainy.mp4`;
            break;

        case (weatherId >= 600 && weatherId < 700):
            emoji = "❄️";
            bgvideo.src = `../Weather/snow.mp4`;
            break;

        case (weatherId >= 700 && weatherId < 800):
            emoji = "🌫️";
            bgvideo.src = isNight
                ? `../Weather/clearNight.mp4`
                : `../Weather/sunny.mp4`;
            break;

        case (weatherId === 800):
            if (isNight) {
                emoji = "🌙";
                bgvideo.src = `../Weather/clearNight.mp4`;
            } else {
                emoji = "☀️";
                bgvideo.src = `../Weather/sunny.mp4`;
            }
            break;

        case (weatherId >= 801 && weatherId < 810):
            emoji = "☁️";
            bgvideo.src = isNight
                ? `../Weather/clearNight.mp4`
                : `../Weather/sunny.mp4`;
            break;
    }

    return emoji;
}

function getLocalTime(timezoneOffset) {
    const date = new Date();

    const utcTime = date.getTime() + (date.getTimezoneOffset() * 60000);
    const cityTime = new Date(utcTime + (1000 * timezoneOffset));

    let hours = cityTime.getHours();
    let minutes = cityTime.getMinutes();
    const ampm = hours >= 12 ? 'PM' : 'AM';

    hours = hours % 12;
    hours = hours ? hours : 12;
    minutes = minutes < 10 ? '0' + minutes : minutes;

    return `${hours}:${minutes} ${ampm}`;
}

function displayError(message) {

    const errordisplay = document.createElement("p");
    errordisplay.textContent = message;
    errordisplay.classList.add("errorMessage");

    card.textContent = "";
    card.style.display = "flex";
    card.appendChild(errordisplay);
}