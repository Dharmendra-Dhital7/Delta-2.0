let btn = document.querySelector("button");

btn.addEventListener("click", async()=>{
    // console.log("Button was clicked");
    let fact =  await getFacts();
    // console.log(fact);
    let para = document.querySelector("#result");
    para.innerText = fact;
});

let url = "https://catfact.ninja/fact";
let url2 = "https://dog.ceo/api/breeds/image/random";

async function getFacts(){
    try {
        let res = await axios.get(url);
       return res.data.fact;
    }
    catch(err) {
        console.log("Error - ", err);
        return "No facts found";
    }
};