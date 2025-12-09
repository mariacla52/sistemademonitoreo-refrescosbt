// Para index
document.addEventListener("DOMContentLoaded", () => {
    const formLogin = document.getElementById("formLogin");
    if (formLogin) {
        formLogin.addEventListener("submit", function(e) {
            e.preventDefault();

            let usuario = document.getElementById("usuario").value;
            let tipo = document.getElementById("tipo").value;

            if (usuario === "" || tipo === "") {
                alert("Todos los campos son obligatorios");
                return;
            }

            if (tipo === "proveedor") {
                window.location.href = "panelproveedor.html";
            } 
            else if (tipo === "admsoftware") { 
                window.location.href = "admsoftware.html";
            } 
            else {
                alert("En este ejercicio solo funciona proveedor o adm.");
            }
        });
    }

    // Para registrarse
    const formRegistro = document.getElementById("formRegistro");

    if (formRegistro) {
        formRegistro.addEventListener("submit", function(e) {
            e.preventDefault();

            let pass1 = document.getElementById("pass1").value;
            let pass2 = document.getElementById("pass2").value;

            if (pass1 !== pass2) {
                alert("Las contraseñas no coinciden");
                return;
            }

            alert("Registro exitoso");
            window.location.href = "index.html";
        });
    }
    
    // Para notificaciones ocultas en panel proveedor y panel adm. software
    const iconoMensajes = document.querySelector(".icono-mensaje");
    const panelNotificaciones = document.getElementById("panel-notificaciones");

    if (iconoMensajes) {
        iconoMensajes.addEventListener("click", () => {
            panelNotificaciones.classList.toggle("oculto");
        });
    }

    // Menu despleable panel proveedor y panel adm. software
    const perfilUsuario = document.querySelector(".perfil-usuario");
    const menuPerfil = document.getElementById("menu-perfil"); 

    if (perfilUsuario && menuPerfil) {
        perfilUsuario.addEventListener("click", () => {
            menuPerfil.classList.toggle("mostrar-menu");
        });
    }

});

// Resaltar maquina deseada desde notificaciones
function irAMaquina(idMaquina) {
    let filaObjetivo = Array.from(document.querySelectorAll(".tabla-inventario tbody tr"))
        .find(fila => fila.querySelector("td").textContent.trim() === idMaquina);

    if (!filaObjetivo) return;
    filaObjetivo.scrollIntoView({ behavior: "smooth", block: "center" });
    filaObjetivo.classList.add("resaltar");
    setTimeout(() => {
        filaObjetivo.classList.remove("resaltar");
    }, 2500);
}


// Actualizar tabla
function actualizarCantidad(boton) {
    
    // Selecciona la fila donde se presiona el boton
    let fila = boton.closest("tr");

    // Celdas necesarias
    let celdaCantidad = fila.querySelector("td:nth-child(4)");
    let celdaEstado = fila.querySelector(".estado");

    // Cantidad actual
    let cantidadActual = celdaCantidad.textContent.trim();

    // Pedir nueva cantidad
    let nuevaCantidad = prompt("Ingrese nueva cantidad (0 - 30):", cantidadActual);

    if (!nuevaCantidad) return;
    if (isNaN(nuevaCantidad)) {
        alert("Debe ingresar solo números.");
        return;
    }

    nuevaCantidad = Number(nuevaCantidad);

    // Guardar cantidad
    celdaCantidad.textContent = nuevaCantidad;

    // Cambiar estado según la cantidad
    if (nuevaCantidad < 5) {
        celdaEstado.textContent = "🛑 Stock crítico";
        celdaEstado.className = "estado rojo";
    } 
    else if (nuevaCantidad < 15) {
        celdaEstado.textContent = "⚠️ Stock bajo";
        celdaEstado.className = "estado amarillo";
    } 
    else {
        celdaEstado.textContent = "🟢 Stock normal";
        celdaEstado.className = "estado verde";
    }
    // Fecha actual
    let fechaActual = new Date();
    let fechaTexto = fechaActual.toLocaleString(); 
    let celdaFecha = fila.querySelector(".fecha");
    celdaFecha.textContent = fechaTexto;
    
    // Ordenar tabla
    ordenarTabla();
}

function ordenarTabla() {

    let tabla = document.querySelector(".tabla-inventario tbody");
    let filas = Array.from(tabla.querySelectorAll("tr"));

    filas.sort((a, b) => {

        let cantA = Number(a.querySelector("td:nth-child(4)").textContent);
        let cantB = Number(b.querySelector("td:nth-child(4)").textContent);

        // ORDEN stock crítico (<5), stock bajo (<15), stock normal (>=15)
        let prioridadA = cantA < 5 ? 1 : cantA < 15 ? 2 : 3;
        let prioridadB = cantB < 5 ? 1 : cantB < 15 ? 2 : 3;

        return prioridadA - prioridadB;
    });

    // Reinsertar filas ordenadas
    filas.forEach(fila => tabla.appendChild(fila));
}