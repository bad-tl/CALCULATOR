const display=document.getElementById("display");
function clearDisplay(){
    display.value="";
}
function appendValue(value){
    display.value += value;
}
function backspace(){
    display.value=display.value.slice(0,-1);
}
function calculate() {
    try {
        display.value = eval(display.value);
    } catch {
        display.value = "Error";
    }
}