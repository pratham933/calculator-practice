let data = "";

function appendToDisplay(value) {

    data += value;

    document.getElementById("display").value = data;

}

function calculate() {

    let result = eval(data);

    document.getElementById("display").value = result;
}

function clearDisplay() {

    data = "";

    document.getElementById("display").value = " ";
}

function backspace() {

    data = data.slice(0, -1);

    document.getElementById("display").value = data;
}