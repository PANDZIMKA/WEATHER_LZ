const API_KEY = "67fce691797b6a9eaee28b0bfa2af192"; // вставь сюда свой ключ OpenWeatherMap

// Получение погоды по названию города
async function getWeather() {
  const city = document.getElementById("cityInput").value;
  if (!city) return;

  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric&lang=ru`;
  const response = await fetch(url);
  const data = await response.json();

  if (data.cod !== 200) {
    document.getElementById("weather").innerText = "Ошибка: город не найден";
    return;
  }

  const weatherType = mapWeatherToType(data.weather[0].main);
  const temperature = Math.round(data.main.temp);

  showWeather(weatherType, city, temperature);
}

// Получение погоды по координатам
async function getWeatherByCoords() {
  const lat = document.getElementById("latInput").value;
  const lon = document.getElementById("lonInput").value;
  if (!lat || !lon) return;

  const url = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric&lang=ru`;
  const response = await fetch(url);
  const data = await response.json();

  if (data.cod !== 200) {
    document.getElementById("weather").innerText = "Ошибка: координаты неверные";
    return;
  }

  const weatherType = mapWeatherToType(data.weather[0].main);
  const temperature = Math.round(data.main.temp);

  showWeather(weatherType, `Координаты: ${lat}, ${lon}`, temperature);
}

function mapWeatherToType(apiWeather) {
  apiWeather = apiWeather.toLowerCase();
  if (apiWeather.includes("clear")) return {label: "солнечно", css: "sunny"};
  if (apiWeather.includes("cloud")) return {label: "облачно", css: "cloudy"};
  if (apiWeather.includes("rain")) return {label: "дождь", css: "rainy"};
  if (apiWeather.includes("snow")) return {label: "снег", css: "snowy"};
  return {label: "облачно", css: "cloudy"};
}

function showWeather(weather, place, temperature) {
  document.body.className = weather.css; // фон меняется по CSS
  document.getElementById("weather").innerText =
    `Погода (${place}): ${weather.label}, температура: ${temperature}°C`;
  renderAnimation(weather.label);
}


// Анимации
function renderAnimation(type) {
  const container = document.getElementById("animation-container");
  container.innerHTML = "";

  if (type === "солнечно") {
    const sun = document.createElement("div");
    sun.className = "sun";
    sun.textContent = "☀️";
    container.appendChild(sun);
  } else if (type === "облачно") {
    for (let i = 0; i < 32; i++) {
      const cloud = document.createElement("div");
      cloud.className = "cloud";
      cloud.textContent = "☁️";
      cloud.style.top = `${Math.random() * 60 + 10}%`;
      cloud.style.animationDuration = `${Math.random() * 15 + 10}s`;
      cloud.style.animationDelay = `${Math.random() * 15}s`;
      container.appendChild(cloud);
    }
  } else if (type === "дождь") {
    for (let i = 0; i < 40; i++) {
      const drop = document.createElement("div");
      drop.className = "drop";
      drop.textContent = "💧";
      drop.style.left = `${Math.random() * 100}%`;
      drop.style.animationDelay = `${Math.random() * 2}s`;
      container.appendChild(drop);
    }
  } else if (type === "снег") {
    for (let i = 0; i < 40; i++) {
      const snowflake = document.createElement("div");
      snowflake.className = "snowflake";
      snowflake.textContent = "❄️";
      snowflake.style.left = `${Math.random() * 100}%`;
      snowflake.style.animationDelay = `${Math.random() * 5}s`;
      container.appendChild(snowflake);
    }
  }
}

// Быстрые города
const quickCities = ["Минск", "Москва", "Берлин", "Париж", "Нью-Йорк", "Пекин", "Токио", "Шанхай", "Дели", "Веллингтон"];
const quickContainer = document.getElementById("quickCities");

quickCities.forEach(city => {
  const btn = document.createElement("button");
  btn.textContent = city;
  btn.onclick = async () => {
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric&lang=ru`;
    const response = await fetch(url);
    const data = await response.json();

    if (data.cod !== 200) {
      document.getElementById("weather").innerText = "Ошибка: город не найден";
      return;
    }

    const weatherType = mapWeatherToType(data.weather[0].main);
    const temperature = Math.round(data.main.temp);
    showWeather(weatherType, city, temperature);
  };
  quickContainer.appendChild(btn);
});
