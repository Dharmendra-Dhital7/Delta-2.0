let lettr = ["w","x","y","z"];

console.log("Last five english letters:");

lettr.forEach(function(element){
    console.log(element);
});


// we can use as obj also:
console.log("Student's Information:");

let students = [
    {
        name:"Dharmendra Dhital",
        course:"B-tech CSE",
        Batch: 2022,
        marks:85,
    },

    {
        name:"Shiddhant Basnet",
        course:"B-tech Civil",
        Batch: 2022,
        marks:98,
    },

    {
        name:"Pankaj Yadav",
        course:"B-tech Chemical",
        Batch: 2022,
        marks:89,
    },

];

let gpa = students.map((el)=>{
    return el.marks / 10 ;
});



// Filter():

let nums = [1,2,3,4,5,6,7,8,9,11,12,13];

let ans = nums.filter((el)=>{
    return el % 2 == 0;
});