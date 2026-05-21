// BIENVENIDA

function mensajeCompra(){

    Swal.fire({
        title: "🌸 Bienvenido a FloraAroma",
        text: "Descubre nuestros perfumes exclusivos",
        icon: "success",
        confirmButtonColor: "#c46b8c"
    });

}


// COMPRAR

function comprar(producto){

    Swal.fire({
        title: "🛒 Producto agregado",
        html: `
            <h2 style="color:#c46b8c;">
                ${producto}
            </h2>

            <p>
                Se agregó correctamente al carrito.
            </p>
        `,
        icon: "success",
        confirmButtonColor: "#c46b8c"
    });

}


// ENVIAR MENSAJE

function enviarMensaje(){

    let nombre =
    document.querySelector("input[type='text']").value;

    let correo =
    document.querySelector("input[type='email']").value;

    let mensaje =
    document.querySelector("textarea").value;

    if(nombre === "" || correo === "" || mensaje === ""){

        Swal.fire({
            title: "⚠ Complete todos los campos",
            icon: "warning",
            confirmButtonColor: "#c46b8c"
        });

        return;
    }

    Swal.fire({
        title: "✅ Mensaje enviado",
        text: "Gracias por contactarnos",
        icon: "success",
        confirmButtonColor: "#c46b8c"
    });

}


// RELOJ DIGITAL

function actualizarHora(){

    let fecha = new Date();

    let hora = fecha.toLocaleTimeString();

    document.getElementById("reloj").innerHTML =
    "🕒 " + hora;

}

setInterval(actualizarHora, 1000);


// CONTADOR VISITAS

let visitas = localStorage.getItem("visitas");

if(visitas == null){

    visitas = 1;

}else{

    visitas = parseInt(visitas) + 1;
}

localStorage.setItem("visitas", visitas);

document.getElementById("contadorVisitas").innerHTML =
"👀 Visitas: " + visitas;


// BOTON ARRIBA

const botonArriba =
document.getElementById("btnArriba");

window.addEventListener("scroll", () => {

    if(window.scrollY > 300){

        botonArriba.classList.add("mostrar");

    }else{

        botonArriba.classList.remove("mostrar");
    }

});


// VOLVER ARRIBA

function volverArriba(){

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
/* =========================
ARCHIVO: productos.js
========================= */

function comprar(producto){

    alert("🛍️ Has seleccionado el perfume: " + producto);

}

/* MENSAJE AL ENTRAR */

window.onload = function(){

    console.log("Página de perfumes cargada correctamente");

}
}