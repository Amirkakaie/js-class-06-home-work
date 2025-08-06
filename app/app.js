alert("hi welcome to the score average calculator please enter your subjects score");
let subject1 = Number(prompt());

let subject2 = Number(prompt());

let subject3 = Number(prompt());

let subject4 = Number(prompt());

function avgScore(a , b, c , d){
    let result = (a + b + c + d) / 4;
    console.log("the average of your subjects score is "+ result);
}

avgScore(subject1,subject2,subject3,subject4);

