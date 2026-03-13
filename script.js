const apiKey = "28946d7e4f300be4b1fea5d4bceffd4b";

function getWeather(){

let city = document.getElementById("city").value;

fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${apiKey}&lang=ru`)
.then(response => response.json())
.then(data => {

let temp = data.main.temp;
let desc = data.weather[0].description;
let icon = data.weather[0].icon;

document.getElementById("result").innerHTML = `
<h2>${data.name}</h2>
<p>🌡 Температура: ${temp} °C</p>
<p>☁️ ${desc}</p>
<img src="https://openweathermap.org/img/wn/${icon}@2x.png">
`;

})
}

function getLocation(){

if(navigator.geolocation){
navigator.geolocation.getCurrentPosition(showPosition);
}else{
alert("Геолокация не поддерживается");
}

}

function showPosition(position){

let lat = position.coords.latitude;
let lon = position.coords.longitude;

fetch(`https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&units=metric&appid=${apiKey}&lang=ru`)
.then(response => response.json())
.then(data => {

let temp = data.main.temp;
let desc = data.weather[0].description;
let icon = data.weather[0].icon;

document.getElementById("result").innerHTML = `
<h2>${data.name}</h2>
<p>🌡 Температура: ${temp} °C</p>
<p>☁️ ${desc}</p>
<img src="https://openweathermap.org/img/wn/${icon}@2x.png">
`;

})
}