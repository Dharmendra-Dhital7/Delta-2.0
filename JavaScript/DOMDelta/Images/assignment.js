// let input = document.createElement("input");
// let button = document.createElement("button");


// button.innerText="Click Me";


// document.querySelector('body').append(input);
// document.querySelector('body').append(button);


let btns = document.querySelectorAll("button");


for(btn of btns){
  ;
   ;
    btn.addEventListener("dblclick", function(){
        console.log("You double clicked");
    });
    btn.addEventListener("click", hello)
    btn.addEventListener("mouseenter", dbClick)
}

function hello(){
    console.log("Hello i am coder");
}

function dbClick(){
    console.log("Puskar Dhital");
}





   