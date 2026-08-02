showPage("home");

function showPage(page){

document.querySelectorAll(".page")
.forEach(p=>p.style.display="none");

document.getElementById(page).style.display="block";

}

const password=document.getElementById("password");

password.addEventListener("keyup",()=>{

let p=password.value;

let strength=document.getElementById("strength");

if(p.length<6){

strength.innerHTML="Weak";

strength.style.color="red";

}

else if(p.match(/[A-Z]/)
&&p.match(/[0-9]/)){

strength.innerHTML="Strong";

strength.style.color="green";

}

else{

strength.innerHTML="Medium";

strength.style.color="orange";

}

});

document.getElementById("confirm")
.addEventListener("keyup",()=>{

let p=password.value;

let c=document.getElementById("confirm").value;

let msg=document.getElementById("match");

if(p===c){

msg.innerHTML="Passwords Match";

msg.style.color="green";

}

else{

msg.innerHTML="Passwords Don't Match";

msg.style.color="red";

}

});

document.getElementById("email")
.addEventListener("keyup",()=>{

let email=document.getElementById("email").value;

let reg=/^[^\s@]+@[^\s@]+\.[^\s@]+$/;

let msg=document.getElementById("emailMsg");

msg.innerHTML=reg.test(email)
?"Valid Email"
:"Invalid Email";

msg.style.color=
reg.test(email)
?"green"
:"red";

});

document.getElementById("message")
.addEventListener("keyup",()=>{

document.getElementById("count").innerHTML=
document.getElementById("message").value.length;

});

function showPassword(){

["password","confirm"].forEach(id=>{

let x=document.getElementById(id);

x.type=x.type==="password"
?"text"
:"password";

});

}

function toggleTheme(){

document.body.classList.toggle("dark");

}

document.getElementById("myForm")
.addEventListener("submit",(e)=>{

e.preventDefault();

let name=document.getElementById("name").value;

document.getElementById("welcome").innerHTML=
"Welcome "+name+" 🎉";

showPage("home");

});