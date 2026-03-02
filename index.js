function WeatherApp() {
    this.apiKey = "YOUR_API_KEY";

    this.searchBtn = document.getElementById("searchBtn");
    this.cityInput = document.getElementById("cityInput");

    this.currentContainer = document.getElementById("currentWeather");
    this.forecastContainer = document.getElementById("forecast");

    this.init();
}
WeatherApp.prototype.init = function () {
    this.searchBtn.addEventListener(
        "click",
        this.handleSearch.bind(this)
    );
};
WeatherApp.prototype.handleSearch = function () {
    const city = this.cityInput.value.trim();

    if (!city) return;

    this.fetchWeatherData(city);
};
WeatherApp.prototype.fetchWeatherData = function (city) {

    const currentURL =
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${this.apiKey}&units=metric`;

    const forecastURL =
        `https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${this.apiKey}&units=metric`;

    Promise.all([
        fetch(currentURL),
        fetch(forecastURL)
    ])
        .then(responses => Promise.all(responses.map(r => r.json())))
        .then(([currentData, forecastData]) => {

            this.displayCurrentWeather(currentData);
            this.displayForecast(forecastData);
        })
        .catch(err => console.error(err));
};
WeatherApp.prototype.displayCurrentWeather = function (data) {

    this.currentContainer.innerHTML = `
        <h2>${data.name}</h2>
        <p>${data.main.temp}°C</p>
        <p>${data.weather[0].description}</p>
    `;
};
WeatherApp.prototype.displayForecast = function (data) {

    this.forecastContainer.innerHTML = "";

    const dailyData = data.list.filter(item =>
        item.dt_txt.includes("12:00:00")
    );

    dailyData.slice(0, 5).forEach(day => {

        const card = document.createElement("div");
        card.className = "forecast-card";

        const date = new Date(day.dt_txt)
            .toLocaleDateString("en-US", { weekday: "short" });

        card.innerHTML = `
            <h3>${date}</h3>
            <img src="https://openweathermap.org/img/wn/${day.weather[0].icon}@2x.png"/>
            <p>${day.main.temp}°C</p>
            <p>${day.weather[0].description}</p>
        `;

        this.forecastContainer.appendChild(card);
    });
};
new WeatherApp();