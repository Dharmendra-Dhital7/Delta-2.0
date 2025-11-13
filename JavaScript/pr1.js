let n = prompt("Enter any number: ");
n = parseInt(n);
console.log(`Table of ${n} is:`);

for(let i=n; i<=n*10; i=i+n){
    console.log(i);
}

console.log(" Loops");
for(let k = 1; k<=3; k++){
    console.log(`Outer loop ${k} is:`)
    for(let j = 1; j<=4; j++){
        console.log(j);
    }
}