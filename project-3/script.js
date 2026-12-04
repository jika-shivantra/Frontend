
let year = 2016;
let month = 2;

let days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

let firstDay = new Date(year, month - 1, 1).getDay();

let totalDays = new Date(year, month, 0).getDate();

let table = document.createElement("table");

let row = document.createElement("tr");

for (let i = 0; i < 7; i++) {
    let th = document.createElement("th");
    th.innerHTML = days[i];
    row.appendChild(th);
}

table.appendChild(row);
 
let date = 1;

for (let i = 0; i < 5; i++) {

    let row = document.createElement("tr");

    for (let j = 0; j < 7; j++) {

        let td = document.createElement("td");

        if (i == 0 && j < firstDay) {
            td.innerHTML = "";
        }
        else if (date <= totalDays) {
            td.innerHTML = date;

            if (j == 0) {
                td.style.color = "red";
            }
            else if (j == 5) {
                td.style.color = "green";
            }

            date++;
            }


        row.appendChild(td);
    }

    table.appendChild(row);
}

document.getElementById("calendar").appendChild(table);
