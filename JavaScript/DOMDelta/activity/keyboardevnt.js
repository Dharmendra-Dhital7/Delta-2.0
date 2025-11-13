let inp = document.querySelector("input");
let btn = document.querySelector("button");

// for input
inp.addEventListener("keydown", function(event){
    console.dir(event);
    console.log("key = ", event.key);
    console.log("code = ", event.code);
    console.log("Key was pressed");
});

// inp.addEventListener("keyup", function(){
//     console.log("Key was released");
// });





// // for Button
// btn.addEventListener("click",function(){
//     console.log("you clicked button");
// })
