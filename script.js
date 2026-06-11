// script.js

function abrirMenu(id){

let menu = document.getElementById(id);

if(menu.style.display === "block"){

menu.style.display = "none";

}else{

menu.style.display = "block";
}
}

function iniciarSesion(){

let usuario = document.getElementById("usuario").value;

let password = document.getElementById("password").value;

if(password !== "1234"){

alert("Contraseña incorrecta");

return;
}

document.getElementById("login").style.display = "none";

if(usuario === "guarda"){

document.getElementById("guarda").style.display = "block";

}

else if(usuario === "supervisor"){

document.getElementById("supervisor").style.display = "block";

}

else if(usuario === "jefe"){

document.getElementById("jefe").style.display = "block";

}

else if(usuario === "residente"){

document.getElementById("residente").style.display = "block";

}

else if(usuario === "admin"){

document.getElementById("admin").style.display = "block";

}

else{

alert("Usuario no válido");

document.getElementById("login").style.display = "flex";
}
}

function cerrarSesion(){

location.reload();
}