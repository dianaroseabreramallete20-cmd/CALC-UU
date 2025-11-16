<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <title>Mini Calculator</title>
    <link rel="stylesheet" href="style.css">
</head>

<body>

<div class="calculator">

    <input type="text" id="display" disabled>

    <div class="buttons">
        <button onclick="pressKey('7')">7</button>
        <button onclick="pressKey('8')">8</button>
        <button onclick="pressKey('9')">9</button>
        <button onclick="pressKey('/')">/</button>

        <button onclick="pressKey('4')">4</button>
        <button onclick="pressKey('5')">5</button>
        <button onclick="pressKey('6')">6</button>
        <button onclick="pressKey('*')">*</button>

        <button onclick="pressKey('1')">1</button>
        <button onclick="pressKey('2')">2</button>
        <button onclick="pressKey('3')">3</button>
        <button onclick="pressKey('-')">-</button>

        <button onclick="pressKey('0')">0</button>
        <button onclick="pressKey('.')">.</button>
        <button onclick="calculate()" class="equal">=</button>
        <button onclick="pressKey('+')">+</button>

        <button onclick="clearDisplay()" class="clear" style="width: 218px;">C</button>
    </div>
</div>

<script src="script.js"></script>
</body>
</html>
Diana forwarded a message
body {
    display: flex;
    height: 100vh;
    justify-content: center;
    align-items: center;
    background: #f2f2f2;
    font-family: Arial;
}

.calculator {
    width: 250px;
    background: #fff;
    padding: 20px;
    border-radius: 15px;
    box-shadow: 0 0 20px rgba(0,0,0,0.2);
}

#display {
    width: 100%;
    height: 50px;
    font-size: 22px;
    text-align: right;
    padding: 10px;
    border: none;
    background: #e6e6e6;
    border-radius: 10px;
    margin-bottom: 15px;
}

.buttons button {
    width: 50px;
    height: 50px;
    font-size: 20px;
    margin: 5px;
    border: none;
    border-radius: 10px;
    cursor: pointer;
    background: #d9d9d9;
    transition: 0.2s;
}

.buttons button:hover {
    background: #bfbfbf;
}

.equal {
    background: #4CAF50 !important;
    color: white;
}

.clear {
    background: #ff4d4d !important;
    color: white;
}
Diana forwarded a message
function pressKey(value) {
    document.getElementById('display').value += value;
}

function calculate() {
    try {
        let result = eval(document.getElementById('display').value);
        document.getElementById('display').value = result;
    } catch {
        document.getElementById('display').value = "Error";
    }
}

function clearDisplay() {
    document.getElementById('display').value = "";
}

