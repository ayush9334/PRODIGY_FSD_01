function register(){

let email=document.getElementById("regEmail").value;
let password=document.getElementById("regPassword").value;

localStorage.setItem("email",email);
localStorage.setItem("password",password);

alert("Registration Successful");

window.location="index.html";

}

function login(){

let email=document.getElementById("email").value;
let password=document.getElementById("password").value;

let savedEmail=localStorage.getItem("email");
let savedPassword=localStorage.getItem("password");

if(email===savedEmail && password===savedPassword){

localStorage.setItem("loggedIn","true");

window.location="dashboard.html";

}
else{

alert("Invalid Email or Password");

}

}