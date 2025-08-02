document.getElementById('fetchForecast').addEventListener('click', async () => {
    const forecastDiv = document.getElementById('forecast');
    forecastDiv.innerHTML = 'Loading...';

    try {
        const response = await fetch('http://localhost:8080/weatherforecast');
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data = await response.json();
        forecastDiv.innerHTML = '<h2>Forecast:</h2>';
        const list = document.createElement('ul');

        data.forEach(item => {
            const listItem = document.createElement('li');
            listItem.textContent = `${item.date}: ${item.summary} (${item.temperatureC}°C / ${item.temperatureF}°F)`;
            list.appendChild(listItem);
        });

        forecastDiv.appendChild(list);
    } catch (error) {
        forecastDiv.innerHTML = `Error: ${error.message}`;
    }
});
