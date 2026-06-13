function convertTemp(){

let temp = document.getElementById("temp").value;
let from = document.getElementById("from").value;
let to = document.getElementById("to").value;

if(temp === ""){
    alert("Please enter a temperature value");
    return;
}

temp = parseFloat(temp);

let celsius;

if(from === "c"){
    celsius = temp;
}
else if(from === "f"){
    celsius = (temp - 32) * 5 / 9;
}
else{
    celsius = temp - 273.15;
}

let result;

if(to === "c"){
    result = celsius;
}
else if(to === "f"){
    result = (celsius * 9 / 5) + 32;
}
else{
    result = celsius + 273.15;
}

const unit = {
    c: "°C",
    f: "°F",
    k: "K"
};

document.getElementById("result").innerHTML =
result.toFixed(2) + " " + unit[to];

let mood = "";

if(celsius < 0){
    mood = "❄️ Freezing Weather";
}
else if(celsius < 20){
    mood = "🌤️ Cool Weather";
}
else if(celsius < 35){
    mood = "☀️ Pleasant Weather";
}
else{
    mood = "🔥 Hot Weather";
}

document.getElementById("mood").innerHTML = mood;

/* Thermometer Animation */
let percentage = Math.min(
    100,
    Math.max(
        0,
        ((celsius + 30) / 80) * 100
    )
);

document.getElementById("level").style.width =
percentage + "%";

/* Result Animation */
document.querySelector(".result").classList.add("show");

}

function resetFields(){

document.getElementById("temp").value = "";

document.getElementById("result").innerHTML =
"Result will appear here";

document.getElementById("mood").innerHTML = "";

document.getElementById("level").style.width = "0%";

document.querySelector(".result").classList.remove("show");

}

/* Swap Button */

document.getElementById("swap").addEventListener("click", function(){

let from = document.getElementById("from");
let to = document.getElementById("to");

let temp = from.value;
from.value = to.value;
to.value = temp;

});