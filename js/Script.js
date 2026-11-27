/*global document, IntersectionObserver*/
// Animación de aparición suave para las tarjetas al hacer scroll
document.addEventListener("DOMContentLoaded", function () {
    "use strict";
    var tarjetas = document.querySelectorAll(".tarjeta");

    var observador = new IntersectionObserver(function (entradas) {
        entradas.forEach(function (entrada) {
            if (entrada.isIntersecting) {
                entrada.target.style.opacity = "1";
                entrada.target.style.transform = "translateY(0)";
            }
        });
    }, { threshold: 0.1 });

    tarjetas.forEach(function (tarjeta) {
        tarjeta.style.opacity = "0";
        tarjeta.style.transform = "translateY(20px)";
        tarjeta.style.transition = "opacity 0.6s ease, transform 0.6s ease";
        observador.observe(tarjeta);
    });
});