const apiKey = "e3b44bd86ba7a7d40c31f46e875eed8b";
const apiURl = "https://api.openweathermap.org/data/2.5/weather?units=metric&q=" ;

async function checkWeather(city) { // Use camelCase for function names (checkWeather)
    // 2. Input Validation (better check)
    if (!city) {
        console.error("City name is empty.");
        // Optionally, display an error message to the user
        return; 
    }
    
    // 3. Error Handling for API call
    try {
        const response = await fetch(apiURl + city + `&appid=${apiKey}`);

        if (!response.ok) {
            // Handle HTTP errors (e.g., 404 City not found)
            if (response.status === 404) {
                alert("City not found. Please check the spelling.");
            } else {
                alert(`An error occurred: ${response.statusText}`);
            }
            return;
        }

        const data = await response.json();
        console.log(data);

        // --- Update UI ---
        document.querySelector('.city').innerHTML = data.name;
        document.querySelector('.temp').innerHTML = Math.round(data.main.temp) + "°C";
        document.querySelector('.humidity').innerHTML = data.main.humidity + "%";
        document.querySelector('.wind').innerHTML = Math.round(data.wind.speed * 3.6) + " km/h"; // 4. Convert m/s to km/h (multiply by 3.6)
        

    } catch (error) {
        // 3. Catch Network errors (e.g., no internet connection)
        console.error("Fetch failed:", error);
        alert("Could not connect to the weather service.");
    }
}

const searchBox = document.querySelector('.search input');
const searchBtm = document.querySelector('.search button');

searchBtm.addEventListener('click',()=> {
    
    if( searchBox.value == null){
        return;
    }
    checkweather(searchBox.value);
})
searchBox.addEventListener('keypress', (event) => {
    // Check if the pressed key is 'Enter' (key code 13 or 'Enter')
    if (event.key === 'Enter') {
        checkWeather(searchBox.value.trim());
    }
});
