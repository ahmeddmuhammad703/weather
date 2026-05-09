const apiKey = "0b6e17fbb7be56131f9bd5c673b119ba";

async function getWeather(){

  const city = document.getElementById("cityInput").value;

  const weatherBox = document.getElementById("weather");

  const errorBox = document.getElementById("error");

  if(city === ""){

    errorBox.innerHTML = "Please enter city name";

    weatherBox.style.display = "none";

    return;
  }

  const url =
  `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

  try{

    const response = await fetch(url);

    const data = await response.json();

    if(data.cod != 200){

      errorBox.innerHTML = "City not found ❌";

      weatherBox.style.display = "none";

      return;
    }

    errorBox.innerHTML = "";

    document.getElementById("temp").innerHTML =
    Math.round(data.main.temp) + "°C";

    document.getElementById("city").innerHTML =
    data.name;

    document.getElementById("desc").innerHTML =
    data.weather[0].description;

    document.getElementById("humidity").innerHTML =
    data.main.humidity + "%";

    document.getElementById("wind").innerHTML =
    data.wind.speed + " km/h";

    document.getElementById("feels").innerHTML =
    Math.round(data.main.feels_like) + "°C";

    document.getElementById("country").innerHTML =
    data.sys.country;

    const icon =
    `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;

    document.getElementById("icon").src = icon;

    weatherBox.style.display = "block";

  }

  catch(error){

    errorBox.innerHTML = "Something went wrong ⚠";

  }

}

document
.getElementById("cityInput")
.addEventListener("keypress", function(event){

  if(event.key === "Enter"){

    getWeather();

  }

});

function clearInput(){

  document.getElementById("cityInput").value = "";

  document.getElementById("weather").style.display = "none";

  document.getElementById("error").innerHTML = "";

}




