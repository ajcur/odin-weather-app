const locationInput = document.querySelector("#location");
const enterBtn = document.querySelector("#enter");
const resultOutput = document.querySelector("#result-text");
const resultGif = document.querySelector("#weather-gif");

async function getWeatherData(location) {
    try {
        const url = `https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${location}?key=TXTNFBLLJSRF9HDRXF2CWL5PC`;
        let response = await fetch(url);
        if (response.status !== 200) {
            throw new Error(response.status);
        }
        let data = await response.json();
        return data;
    } catch (error) {
        throw new Error(error);
    }
}

async function getWeatherGif(weatherTerm) {
    try {
        let cleanedWeatherTerm = Array.from(weatherTerm)
            .map((letter) => {
                if (letter === " ") {
                    letter = "_";
                }
                return letter;
            })
            .join("");
        const url = `https://api.giphy.com/v1/gifs/translate?api_key=NBEdJwyX0JxkYHMWKqGeHV89g1Y3l8a3&s=${cleanedWeatherTerm}_sky`;
        console.log(url);
        let response = await fetch(url);
        if (response.status !== 200) {
            throw new Error(response.status);
        }
        let data = await response.json();
        resultGif.src = data.data.images.original.url;
    } catch (error) {
        throw new Error(error);
    }
}

enterBtn.addEventListener("click", async (e) => {
    e.preventDefault();
    let location = locationInput.value;
    enterBtn.textContent = "Loading...";
    let data = await getWeatherData(location).finally(() => {
        enterBtn.textContent = "Enter";
    });
    let conditions = data.currentConditions.conditions;
    resultOutput.textContent = `The weather in ${location} is currently: ${conditions}`;
    getWeatherGif(conditions);
    console.log(data);
});
