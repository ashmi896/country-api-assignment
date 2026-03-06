let params = new URLSearchParams(window.location.search);

let code = params.get("country");

fetch(`https://restcountries.com/v3.1/alpha/${code}`)
.then(res => res.json())
.then(data => {

let c = data[0];

document.getElementById("countryName").innerText = c.name.common;

let currency = Object.values(c.currencies)[0].name;

let languages = Object.values(c.languages).join(", ");

document.getElementById("detail").innerHTML = `

<div class="countryCard">

<div class="flag">
<img src="${c.flags.png}">
</div>

<div class="info">

<p><b>Native Name:</b> ${Object.values(c.name.nativeName)[0].common}</p>

<p><b>Capital:</b> ${c.capital}</p>

<p><b>Population:</b> ${c.population}</p>

<p><b>Region:</b> ${c.region}</p>

<p><b>Subregion:</b> ${c.subregion}</p>

<p><b>Area:</b> ${c.area} Km²</p>

<p><b>Country Code:</b> ${c.idd.root}${c.idd.suffixes}</p>

<p><b>Languages:</b> ${languages}</p>

<p><b>Currencies:</b> ${currency}</p>

<p><b>Timezones:</b> ${c.timezones}</p>

<button onclick="showMap('${c.maps.googleMaps}')">
Show Map
</button>

</div>

</div>

`;

if(c.borders){

c.borders.forEach(border => {

fetch(`https://restcountries.com/v3.1/alpha/${border}`)
.then(res => res.json())
.then(data => {

let neighbour = data[0];

document.getElementById("neighbours").innerHTML += `
<img src="${neighbour.flags.png}" width="150" style="margin:10px">
`;

});

});

}

});

function showMap(url){
window.open(url, "_blank");
}