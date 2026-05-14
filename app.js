//Variables
let imagen = document.querySelectorAll(".lista"),
    incremento = true,
    valor = 0,
    fondoCaptura,
    itemHide = true;
    
const fondoBody = document.querySelector("#imagen_container"),
      expand = document.querySelector(".expand"),
      compress = document.querySelector(".compress"),
      container = document.querySelector(".container");
      

//Cambio de Fondo de Pantalla
imagen.forEach(function(e) {
    e.addEventListener("click", function(e) {
        if (itemHide == true) {
            localStorage.setItem('imagen', e.target.nextSibling.nextSibling.src);
            fondoCaptura = localStorage.getItem('imagen');
            fondoBody.src = fondoCaptura;
        }
    });
})
fondoCaptura = localStorage.getItem('imagen');
fondoBody.src = fondoCaptura;

//Expandir Imagen
expand.addEventListener("click", function() {
    container.style.opacity = '0';
    expand.style.display = "none";
    itemHide = false;
})

compress.addEventListener("click", function() {
    container.style.opacity = '1';
    expand.style.display = "initial";
    itemHide = true;
})