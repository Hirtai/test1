function login(){
    let username = document.getElementById("username").value;
    let password = document.getElementById("password").value;
    if(username == "admin" && password == "admin"){
        localStorage.setItem("currUser", username);
        window.location.href = "home.html";
    }else{
        alert("Invalid username or password");
    }
}
window.onload = function () {
    let user = localStorage.getItem("currUser");

    if (user) {
        document.getElementById("nameofcurrentuser").innerText =
            "Logged in as: " + user;
    }
};
function logout() {
    localStorage.removeItem("currUser");
    window.location.href = "login.html"
}

const latitude = 41.7151;
const longitude = 44.8271;


const tempEl = document.getElementById("temp");
const descEl = document.getElementById("desc");


async function fetchWeather() {
    try {
        const url = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true&timezone=auto`;
        const response = await fetch(url);
        const data = await response.json();

        displayWeather(data);
    } catch (err) {
        console.error("Error fetching weather:", err);
        tempEl.textContent = "Unable to load weather data";
        descEl.textContent = "";
    }
}

function displayWeather(data) {
    const current = data.current_weather;

    tempEl.textContent = `Temperature: ${current.temperature}°C`;

    const weatherCode = current.weathercode;
    descEl.textContent = `Weather code: ${weatherCode}`;

}
function weatherCodeToText(code) {
    const codes = {
        0: "Clear sky",
        1: "Mainly clear",
        2: "Partly cloudy",
        3: "Overcast",
        45: "Fog",
        51: "Drizzle",
        61: "Rain",
        80: "Rain showers",
        95: "Thunderstorm",
    };
    return codes[code] || "Unknown weather";
}

function displayWeather(data) {
    const current = data.current_weather;
    tempEl.textContent = `Temperature: ${current.temperature}°C`;
    descEl.textContent = weatherCodeToText(current.weathercode);
}

fetchWeather();
