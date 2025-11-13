// let btn = document.querySelector("button");



// btn.addEventListener("click", function(){
// let h3 = document.querySelector("h3");
// let randomColor = getRandomColor();
// h3.innerText = randomColor;



// let div = document.querySelector("body");
// div.style.backgroundColor = randomColor;

// console.log("Color Updated");
// });


// function getRandomColor() {
//     let red = Math.floor(Math.random() * 255);
//     let green = Math.floor(Math.random() * 255);
//     let blue = Math.floor(Math.random() * 255);


//     let color = `rgb(${red}, ${green}, ${blue})`;
//     return color;
// }



let btn = document.querySelector("button");


btn.addEventListener("click", function(){
    let h3 = document.querySelector("h3");
    let randomColor = getRandCol();
    h3.innerText = randomColor;
    h3.style.color = randomColor;
   
   



    let div = document.querySelector("div");
    div.style.backgroundColor = randomColor;
    div.style.color ="white";
});



function getRandCol(){
    let red = Math.floor(Math.random() * 255);
    let green = Math.floor(Math.random() * 255);
    let blue = Math.floor(Math.random() * 255);

    let color = `rgb(${red}, ${green}, ${blue})`;
    return color;
}


let box = document.querySelector(".box");

box.addEventListener("mouseenter", function(){
    console.log("you enter inside the box.");
});

 