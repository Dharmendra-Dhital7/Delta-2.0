// Promises in Js:

function savetoDb(data,success, failure){
let internetSpeed = Math.floor(Math.random()*10)+1;
if(internetSpeed > 4){
success();
}
else{
  failure();
}
};

savetoDb("apna college", ()=>{
  console.log("Success1: Your data was saved");
  savetoDb("Hello World", ()=>{
    console.log("Success2: Your data was saved");
    savetoDb("Dharmendra", ()=>{
      console.log("Success3: Your data was saved");
      savetoDb("Sijan", ()=>{
        console.log("Success4: Data was saved");
      }, ()=>{
        console.log("Failure4: Not saved");
      })
    }, ()=>{
      console.log("Failure3: weak connection not saved");
    })
  }, ()=>{
    console.log("Failure2: Weak connection not saved");
  });
},()=>{
  console.log("Failure1: Weak connection not saved");
});
