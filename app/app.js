alert("hi welcome to the score average calculator please enter your subjects score");
let subject1 = prompt();

let subject2 = prompt();

let subject3 = prompt();

let subject4 = prompt();

function avgScore(a , b, c , d){
    let result = (a + b + c + d) / 4;
    console.log("the average of your subjects score is "+ result);
}

avgScore(subject1,subject2,subject3,subject4);

