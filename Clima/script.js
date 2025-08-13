const apiKey = "e6414154ca7d420e9fd184944251208"; 
const weatherResult = document.getElementById("weather-result");
const errorMessage = document.getElementById("error-message");

function clickInButton() {
    const city = document.getElementById("city-input").value;
    citySearch(city)
}

async function citySearch(city) {
    const data = await fetch(`https://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${encodeURIComponent(city)}&aqi=no&lang=pt`).then (response => response.json())
    putData(data);
}

function putData(data) {
    try{
        document.getElementById("city-name").innerText = data.location.name + " - " + data.location.country;
        document.getElementById("local-time").innerText = data.location.localtime;
        document.getElementById("weather-icon").src = data.current.condition.icon;
        document.getElementById("weather-icon").alt = data.current.condition.text;
        document.getElementById("temperature").innerText = data.current.temp_c + "°C";
        document.getElementById("condition").innerText = data.current.condition.text;
        document.getElementById("feels-like").innerText = data.current.feelslike_c + "°C";
        document.getElementById("humidity").innerText = data.current.humidity + "%";
        document.getElementById("wind-speed").innerText = data.current.wind_kph + " km/h";
        document.getElementById("pressure").innerText = data.current.pressure_mb + " mb";
        document.getElementById("visibility").innerText = data.current.vis_km + " km";
        document.getElementById("uv-index").innerText = data.current.uv;

        weatherResult.classList.remove("hidden");
        errorMessage.classList.add("hidden");
    }catch (error) {
        weatherResult.classList.add("hidden");
        errorMessage.classList.remove("hidden");
        errorMessage.querySelector("p").innerText = "Cidade não encontrada. Tente novamente.";
        console.error(error);
    }
}

document.getElementById("search-btn").addEventListener("click", clickInButton);
