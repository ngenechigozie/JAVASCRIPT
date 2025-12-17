// console.log("Hello World");


//SCOPE
//1. Global Scope
// let firstName = "femi"//global

2. // Function Scope
// function studentName(){
//     let surName = "Ola"; //function scope
//     let firstName= "Chigozie";
//     console.log(firstName);
//     return surName;
// } 
// studentsName() // the output shows reference errpr, student name not defined



//3. Block Scope
// 

let score = 92;
if (score >= 80){
    console.log("Grade is A");
}else if (score >= 79){
    console.log("Grade is B");
}else if (score>=69){
    console.log("Grade is C");
}else if (score>=59){
    console.log ("Grade is D");
}else if (score>=49){
    console.log("Grade is E")
}else {
    console.log ("Grade is F");
}