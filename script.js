const apiKey = "&appid=4b4d0ad9ad8ea0bdc9cf5c3f5c2da543";
const apiUrl = "https://api.openweathermap.org/data/2.5/weather?";
const apiUnit = "&units=metric";
const defaultCity = "q=islamabad";

let userCity = document.querySelector(".search input");
let searchBtn = document.querySelector(".search button");

let temperature = document.querySelector(".temp");
let cityName = document.querySelector(".cityname");
let humid = document.querySelector(".humidity");
let windSpeed = document.querySelector(".wind");
let weatherIcon = document.querySelector('.weather .weathericon')

const defaultlWeather = async () => {
    const response = await fetch(apiUrl + defaultCity + apiKey + apiUnit);
    var data = await response.json();
    if (response.ok) {
        temperature.innerHTML = Math.round(data.main.temp) + "°C";
        cityName.innerHTML = data.name;
        humid.innerHTML = data.main.humidity + "%";
        windSpeed.innerHTML = data.wind.speed + " Km/hr";
      }
}
defaultlWeather();



async function checkWeather() {
  if (userCity.value) {
    let city = `q=${userCity.value}`;
    const response = await fetch(apiUrl + city + apiKey + apiUnit);
    var data = await response.json();
    if (response.ok) {
      temperature.innerHTML = Math.round(data.main.temp) + "°C";
      cityName.innerHTML = data.name;
      humid.innerHTML = data.main.humidity + "%";
      windSpeed.innerHTML = data.wind.speed + " Km/hr";
      if(data.weather[0].main==='Clouds'){
        weatherIcon.src = 'images/clouds.png'
      }
      else if(data.weather[0].main==='Clear'){
        weatherIcon.src = 'images/clear.png'
      }
      else if(data.weather[0].main==='Rain'){
        weatherIcon.src = 'images/rain.png'
      }
      else if(data.weather[0].main==='Drizzle'){
        weatherIcon.src = 'images/drizzle.png'
      }
      else if(data.weather[0].main==='Mist'){
        weatherIcon.src = 'images/mist.png'
      }
    } else {
      alert("Enter Correct City Name");
    }
  } else {
    alert("First Enter City Name");
  }
}
