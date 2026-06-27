const apiKey = "5197addc9673e86b8f1063509468f982";

async function getWeather() {

    const city = document.getElementById("city").value;
    const loading = document.getElementById("loading");
    const weather = document.getElementById("weather");

    loading.innerHTML = "Loading...";
    weather.innerHTML = "";

    try {

        const response = await fetch(
            `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`
        );

        if (!response.ok) {
            throw new Error("City not found");
        }

        const data = await response.json();

        loading.innerHTML = "";

        weather.innerHTML = `
            <h2>${data.name}</h2>
            <p>Temperature: ${data.main.temp} °C</p>
            <p>Weather: ${data.weather[0].main}</p>
            <p>Humidity: ${data.main.humidity}%</p>
        `;

    } catch (error) {

        loading.innerHTML = "";
        weather.innerHTML = "<p>City not found</p>";

    }

}