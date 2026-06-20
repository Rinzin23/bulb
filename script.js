const bulb = document.getElementById("bulb");
const button = document.getElementById("mySwitch");
const status = document.getElementById("status");

let isOn = false;

button.addEventListener("click", function(){

    isOn = !isOn;

    if(isOn){

        bulb.style.background = "yellow";
        bulb.style.boxShadow =
        "0 0 30px yellow, 0 0 60px yellow, 0 0 120px yellow";

        button.textContent = "Turn Off";

        status.textContent = "💡 Bulb is ON";
        status.style.color = "lime";

    }else{

        bulb.style.background = "#666";
        bulb.style.boxShadow = "none";

        button.textContent = "Turn On";

        status.textContent = "⚫ Bulb is OFF";
        status.style.color = "white";
    }

});