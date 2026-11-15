var display = document.getElementById("display");
const addNumber = (number) =>{
    display.value += number;
}
const removeDisplay = ()=>{
    display.value = display.value.slice(0, -1);
}
const removedisplay = ()=>{
    display.value = display.value.slice(-1, 0);
}
const calculate = () =>{
    display.value = eval(display.value);
}