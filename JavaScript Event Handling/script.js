// a. Form Validation
function validateForm(){
    let name = document.getElementById("name").value;
    let mail = document.getElementById("email").value;
    let pass = document.getElementById("password").value;
    let output = document.getElementById("formOutput");

    if(name=="" || mail=="" || pass==""){
        output.innerHTML = "⚠ All fields are required!";
        output.style.color = "red";
        return false;
    }

    output.innerHTML = `✔ Welcome ${name}, Registration Successful!`;
    output.style.color = "green";
    return false;
}

// b. Open New Window
function openWindow(){
    window.open("https://www.wikipedia.org","_blank","width=800,height=600");
}

// c. Change background color
let colors = ["#ff9999","#99ffcc","#99ccff","#ffff99"];
let index = 0;

function changeColor(){
    document.body.style.background = colors[index];
    index = (index + 1) % colors.length;
}

// d. Display Calendar
function showCalendar(){
    let year = parseInt(document.getElementById("year").value);
    let month = parseInt(document.getElementById("month").value);
    let days = new Date(year, month+1, 0).getDate();
    let startDay = new Date(year, month, 1).getDay();

    let table = `<h3>${new Date(year,month).toLocaleString('default',{month:'long'})} ${year}</h3>`;
    table += "<table><tr><th>Sun</th><th>Mon</th><th>Tue</th><th>Wed</th><th>Thu</th><th>Fri</th><th>Sat</th></tr><tr>";

    for(let i=0;i<startDay;i++) table+="<td></td>";

    for(let d=1;d<=days;d++){
        table += `<td>${d}</td>`;
        if((d + startDay) % 7 == 0) table+="</tr><tr>";
    }

    table+="</tr></table>";
    document.getElementById("calendarBox").innerHTML = table;
}

// e. Mouseover event
function hoverEffect(){
    document.getElementById("hoverBox").style.background="yellow";
}

function removeHover(){
    document.getElementById("hoverBox").style.background="lightgray";
}
