
let app1 = document.createElement("li");

let img1 = document.createElement("img");
img1.src = "netflix.jpeg";
img1.width = 25;

app1.appendChild(img1);
app1.appendChild(document.createTextNode(" Netflix"));


let app2 = document.createElement("li");

let img2 = document.createElement("img");
img2.src = "prime.png";
img2.width = 25;

app2.appendChild(img2);
app2.appendChild(document.createTextNode(" Amazon Prime"));


let app3 = document.createElement("li");

let img3 = document.createElement("img");
img3.src = "disney.jpeg";
img3.width = 25;

app3.appendChild(img3);
app3.appendChild(document.createTextNode(" Hotstar"));


document.getElementById("apps").appendChild(app1);
document.getElementById("apps").appendChild(app2);
document.getElementById("apps").appendChild(app3);
