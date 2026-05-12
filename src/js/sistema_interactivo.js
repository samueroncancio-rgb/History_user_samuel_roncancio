let nameUser = prompt("Enter your name");
let ageUser =parseInt (prompt("Enter your age"));
if (typeof ageUser!== "number"){

    console.log("Error, please enter your age in number")

}
else if (ageUser<18){
    console.log(`Hello ${nameUser}, You're underage. Keep learning and enjoying coding!`)

}else{
    console.log(`Hello ${nameUser}, You are of legal age. Get ready for great opportunities in the world of programming!`)
}