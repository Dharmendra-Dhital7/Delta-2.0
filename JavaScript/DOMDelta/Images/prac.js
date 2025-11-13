let para1 = document.createElement("p");
para1.innerText ="Hey I am Red";
para1.style.color="red";


let bdy =document.querySelector('body');
bdy.append(para1);



let h3 = document.createElement("h3");
h3.innerText="Hey i am blue h3!";

document.querySelector('body').append(h3);
h3.classList.add("blue");

//3

let div = document.createElement("div");
let h1 = document.createElement("h1");
let para2 = document.createElement("p");

h1.innerText = "i M in a div";
para2 = "Mee Too!";


div.append(h1);
div.append(para2);

div.classList.add("box");

document.querySelector('body').append(div);
