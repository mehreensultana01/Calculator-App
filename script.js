let display = document.getElementById("display");

let historyBox = document.getElementById("history");


// Add value to display

function appendValue(value){
    display.value += value;
}


// Clear screen

function clearDisplay(){
    display.value = "";
}


// Delete last character

function deleteNumber(){

    display.value =
    display.value.slice(0,-1);
}


// Percentage function

function percentage(){

    try{

        if(display.value !== ""){
            display.value =
            eval(display.value) / 100;
        }
    }

    catch{
        display.value="Error";
    }
}


// Calculate result

function calculate(){

    try{

        let expression = display.value;
        let result = eval(expression);
        historyBox.innerHTML +=
        expression + " = " + result + "<br>";

        display.value=result;
    }

    catch{

        display.value="Error";
    }
}


// Keyboard support

document.addEventListener(
"keydown",
function(event){


let key = event.key;


if(
(key >= "0" && key <= "9") ||
key === "+" ||
key === "-" ||
key === "*" ||
key === "/" ||
key === "."
){

appendValue(key);
}


else if(key === "Enter"){

calculate();
}


else if(key === "Backspace"){

deleteNumber();
}


else if(key === "Escape"){

clearDisplay();
}


else if(key === "%"){

percentage();

}

}
);