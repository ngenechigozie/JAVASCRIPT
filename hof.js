


// //IIFE - Immediately Invoked Function Expression
// //})()

// //High Order Function- hof
// //1. It takes one or more function as argument or
// //2. It returns a function as its result

// function greet(name){
//     return "Hello "+ name;
// }
// function hof (callback){
//     let firstName= "Ola";
//     let result = callback (firstName);
//     return result

// }
// console.log(hof(greet))


// //syntax
// const highOrderFunction = (callback1, callback2) => {
//     return cancelCallback(1)
// }

// function callbackfunction(){
//     console.log("I am a callback function")
// }

// function highOrderFunction(func){
//     console.log("I am a hight Order function");
//     func()
// }

// highOrderFunction(callbackfunction)



//multiple functions
function getCertificate(score, name){
    console.log(`${name} passed with ${score}%`)
}

function noCertificate(score,name){
    console.log(`${name} is not getting a certificate beacuse she had ${score}%`)
}


function witFinalGrade(score,name,graduating,notGraduating){
    if (score >= 65){
        graduating(score, name)
    }else{
        notGraduating(score,name)
    }
}
witFinalGrade(65, "Fatemeh", getCertificate, noCertificate)
witFinalGrade(50, "Femi", getCertificate, noCertificate)


const students = ["Ola", "Etin", "Thaisa", "Sreyasi", "Rupinder"]

students.forEach(function(student){
    console.log(student + " ia a student of MCA")
})

students.map ((student, index)=>{
    console.log(`${student} is at position ${index}`)
})