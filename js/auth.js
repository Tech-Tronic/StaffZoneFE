function login(){

const email=document.getElementById("email").value
const pass=document.getElementById("password").value

if(email==="admin@staffzone.com" && pass==="123456"){

localStorage.setItem("auth","true")

window.location="dashboard.html"

}else{

alert("Wrong credentials")

}

}