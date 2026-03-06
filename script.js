let allCountries = [];

fetch("https://restcountries.com/v3.1/all?fields=name,flags,currencies,cca3,maps")
.then(response => response.json())
.then(data => {

allCountries = data;

displayCountries(allCountries);

})
.catch(error => console.log(error));


function displayCountries(countries){

let container = document.getElementById("countries");

container.innerHTML = "";

countries.forEach(country => {

let currency = "";

if(country.currencies){
currency = Object.values(country.currencies)[0].name;
}

let date = new Date().toLocaleString();

container.innerHTML += `

<div class="countryCard">

<div class="flag">
<img src="${country.flags.png}">
</div>

<div class="info">

<h2>${country.name.common}</h2>

<p>Currency: ${currency}</p>

<p>Current date and time: ${date}</p>

<button onclick="showMap('${country.maps.googleMaps}')">
Show Map
</button>

<button onclick="showDetail('${country.cca3}')">
Detail
</button>

</div>

</div>

`;

});

}


function showMap(url){
window.open(url,"_blank");
}


function showDetail(code){
window.location.href = `detail.html?country=${code}`;
}


document.getElementById("search").addEventListener("input",function(){

let text = this.value.toLowerCase();

let filtered = allCountries.filter(c =>
c.name.common.toLowerCase().includes(text)
);

displayCountries(filtered);

});