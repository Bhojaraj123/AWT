// Math Object
function showMath() {
    let num = parseFloat(document.getElementById("mathInput").value);
    document.getElementById("mathResult").innerHTML = `
    Round: ${Math.round(num)} <br>
    Square: ${Math.pow(num, 2)} <br>
    Square Root: ${Math.sqrt(num)} <br>
    Absolute: ${Math.abs(num)} <br>
    Random (0-100): ${Math.floor(Math.random() * 101)}
    `;
}

// String Object
function showString() {
    let str = document.getElementById("stringInput").value;
    document.getElementById("stringResult").innerHTML = `
    Length: ${str.length} <br>
    Uppercase: ${str.toUpperCase()} <br>
    Lowercase: ${str.toLowerCase()} <br>
    Substring (0-3): ${str.substring(0, 3)} <br>
    Replace 'a' with '@': ${str.replace(/a/g, '@')}
    `;
}

// Array Object
function showArray() {
    let arr = document.getElementById("arrayInput").value.split(",").map(Number);

    arr.push(99);
    arr.pop();

    document.getElementById("arrayResult").innerHTML = `
    Sorted: ${arr.sort((a,b)=>a-b)} <br>
    Reverse: ${arr.reverse()} <br>
    Length: ${arr.length} <br>
    First Element: ${arr[0]} <br>
    Slice(1,3): ${arr.slice(1,3)}
    `;
}

// Date Object
function showDate() {
    let userDate = new Date(document.getElementById("dateInput").value);
    document.getElementById("dateResult").innerHTML = `
    Full Date: ${userDate} <br>
    Year: ${userDate.getFullYear()} <br>
    Month: ${userDate.getMonth() + 1} <br>
    Day: ${userDate.getDate()} <br>
    Day of Week: ${["Sun","Mon","Tue","Wed","Thu","Fri","Sat"][userDate.getDay()]}
    `;
}
