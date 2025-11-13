let modeBtn = document.querySelector("#mode");
let body = document.querySelector("body");
let currMode = "Light";


modeBtn.addEventListener("click", () => {
    // console.log("You are trying to change mode.")
    if (currMode === "Light") {
        currMode = "dark";
        body.classList.add("dark");
        body.classList.remove("Light");
        // document.querySelector("body").style.backgroundColor = "black";
    } else {
        currMode = "Light";
        body.classList.add("Light");
        body.classList.remove("dark");
        // document.querySelector("body").style.backgroundColor = "white";
    }
    console.log(currMode);
});