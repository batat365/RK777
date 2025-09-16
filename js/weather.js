const apiKey = "eb8011f240b07bf88463b9f411417dd6";
const city = "São Paulo";

async function getWeather() {
  const response = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric&lang=pt_br`);
  const data = await response.json();

  document.getElementById("location").innerText = `📍 ${data.name}`;
  document.getElementById("temperature").innerText = `🌡️ ${data.main.temp}°C`;
  document.getElementById("description").innerText = `${data.weather[0].description}`;
  document.getElementById("weatherIcon").src = `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;
}

setInterval(getWeather, 10000);
getWeather();
