let div = document.querySelector("div");
let ul = document.querySelector("ul");
let lis = document.querySelectorAll("li");


div.addEventListener("click", function(){
    console.log("Div was clicked");
});


// To stop events bubbling effect we have to use the method = event.stopPropagation();
// on the nested elements.
ul.addEventListener("click", function(event){
    event.stopPropagation();
    console.log("ul was clicked");
});


for(li of lis){
    li.addEventListener("click",function(event){
        event.stopPropagation();
        console.log("Li was clicked");
    });
}