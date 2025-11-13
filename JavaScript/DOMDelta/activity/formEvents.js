//Event Default in Javascript: 

//1) let form = document.querySelector("form");

// form.addEventListener("submit", function(event){
//     event.preventDefault();
//    console.log("Form Submitted");
//    alert("Form Submitted");
// })




// 2) To Access input data:

// let form = document.querySelector("form");

// form.addEventListener("submit", function(event){
//     event.preventDefault();  // to prevent or stop events default
    

    // 2nd step: to access input 
    // let inp = document.querySelector("input");
    // console.dir(inp);   // print input object.
    // console.log(inp.value);   // gives the values of 
    // input whatever given by user
// });



// to extract input value:

let form = document.querySelector("form");


form.addEventListener("submit", function(event){
    event.preventDefault();


    let user = document.querySelector("#user");
    let pass = document.querySelector("#pass");
    let eml = document.querySelector("#email");


    console.log(` username = ${user.value}`);
    console.log( ` password = ${pass.value}`);
    console.log( ` email = ${eml.value}`);

    alert(`Hi ${user.value}, Your password is set to ${pass.value}`);
});



