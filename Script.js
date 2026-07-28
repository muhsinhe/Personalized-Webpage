const form = document.getElementById("userForm");

form.addEventListener("submit", function(event){

event.preventDefault();

const name = document.getElementById("name").value;
const age = Number(document.getElementById("age").value);

// Save data in localStorage
localStorage.setItem("name", name);
localStorage.setItem("age", age);

// Personalized Greeting using Template Literals
document.getElementById("greeting").innerHTML =
`Welcome ${name}!`;

// if...else
if(age >= 18){
    document.getElementById("message").innerHTML =
    "You are an adult.";
}else{
    document.getElementById("message").innerHTML =
    "You are under 18 years old.";
}

// Function
function calculateMonths(age){
    return age * 12;
}

document.getElementById("months").innerHTML =
`Your age in months is ${calculateMonths(age)} months.`;

// Loop
let text = "";

for(let i = 1; i <= 5; i++){

text += "Never give up on your dreams!<br>";

}

document.getElementById("quotes").innerHTML = text;

});