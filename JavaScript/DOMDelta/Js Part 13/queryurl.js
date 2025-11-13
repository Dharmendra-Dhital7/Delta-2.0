let url = " http://universities.hipolabs.com/search?name= ";
let btn = document.querySelector("#btn");

btn.addEventListener("click", async()=>{
    getColleges();
})

let country = "nepal";

async function getColleges(){
    try{
        let res = await axios.get(url + country);
        console.log(res);
    }
    catch(err){
        console.log("Error: ", err);
        return [];
    }
};