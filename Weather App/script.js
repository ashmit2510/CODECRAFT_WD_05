const apiKey = "b35bb61ae9c698b0be358400aa4a7184"; // <-- Replace with your actual API key
const searchBtn = document.getElementById("searchBtn");
const locationBtn = document.getElementById("locationBtn");
const weatherDiv = document.getElementById("weather");
const errorDiv = document.getElementById("error");
const weatherIcon = document.getElementById("weatherIcon");

// Fetch weather by city
async function getWeather(city) {
  try {
    const response = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`
    );
    const data = await response.json();
    if (data.cod === "404") {
      showError("City not found!");
      return;
    }
    displayWeather(data);
  } catch {
    showError("Error fetching data. Try again.");
  }
}

// Fetch weather by user's location
function getLocationWeather() {
  if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(async pos => {
      const { latitude, longitude } = pos.coords;
      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?lat=${latitude}&lon=${longitude}&appid=${apiKey}&units=metric`
      );
      const data = await response.json();
      displayWeather(data);
    }, () => showError("Location access denied."));
  } else {
    showError("Geolocation not supported.");
  }
}

// Display data
function displayWeather(data) {
  weatherDiv.style.display = "block";
  errorDiv.textContent = "";

  document.getElementById("cityName").textContent = `${data.name}, ${data.sys.country}`;
  document.getElementById("description").textContent = data.weather[0].description;
  document.getElementById("temp").textContent = data.main.temp.toFixed(1);
  document.getElementById("humidity").textContent = data.main.humidity;
  document.getElementById("wind").textContent = data.wind.speed;

  const condition = data.weather[0].main.toLowerCase();
  updateBackground(condition);
  updateIcon(condition);
}

// Set weather icon
function updateIcon(condition) {
  const icons = {
    clear: "https://cdn-icons-png.flaticon.com/512/6974/6974833.png",
    clouds: "https://cdn-icons-png.flaticon.com/512/414/414825.png",
    rain: "https://cdn-icons-png.flaticon.com/512/1163/1163624.png",
    drizzle: "https://cdn-icons-png.flaticon.com/512/3076/3076129.png",
    thunderstorm: "https://cdn-icons-png.flaticon.com/512/1146/1146860.png",
    snow: "https://cdn-icons-png.flaticon.com/512/642/642102.png",
    mist: "https://cdn-icons-png.flaticon.com/512/4005/4005901.png"
  };
  weatherIcon.src = icons[condition] || icons.clear;
}

// Change background color
function updateBackground(condition) {
  const body = document.body;
  if (condition.includes("clear")) {
    body.style.background = "linear-gradient(135deg, #f9d423, #ff4e50)";
  } else if (condition.includes("cloud")) {
    body.style.background = "linear-gradient(135deg, #bdc3c7, #2c3e50)";
  } else if (condition.includes("rain") || condition.includes("drizzle")) {
    body.style.background = "linear-gradient(135deg, #667db6, #0082c8)";
  } else if (condition.includes("snow")) {
    body.style.background = "linear-gradient(135deg, #83a4d4, #b6fbff)";
  } else if (condition.includes("thunder")) {
    body.style.background = "linear-gradient(135deg, #141E30, #243B55)";
  } else {
    body.style.background = "linear-gradient(135deg, #74ebd5, #ACB6E5)";
  }
}

function showError(msg) {
  errorDiv.textContent = msg;
  weatherDiv.style.display = "none";
}

// Event listeners
searchBtn.addEventListener("click", () => {
  const city = document.getElementById("city").value.trim();
  if (city) getWeather(city);
});

locationBtn.addEventListener("click", getLocationWeather);
