// Arrays principales del simulador de tienda
const catalogoProductos = ["Teclado", "Mouse", "Monitor", "Auriculares", "Webcam"];
const carritoCompras = [];

// Función para recorrer y mostrar cualquier lista de productos usando for...of
function mostrarListaProductos(lista, titulo) {
    console.log("=== " + titulo + " ===");
    for (const producto of lista) {
        console.log("Producto: " + producto);
    }
}

// Función para manipular los extremos del array (push, unshift y pop)
function gestionarNovedadesCatalogo(lista) {
    // Agregar un nuevo elemento al final con push
    const nuevoProductoFinal = prompt("Ingresá un nuevo producto para agregar al final del catálogo:");
    if (nuevoProductoFinal !== null && nuevoProductoFinal !== "") {
        lista.push(nuevoProductoFinal);
        console.log("Se agregó al final: " + nuevoProductoFinal);
    }

    // Agregar un elemento al principio con unshift
    const nuevoProductoInicio = prompt("Ingresá un producto destacado para agregar al inicio del catálogo:");
    if (nuevoProductoInicio !== null && nuevoProductoInicio !== "") {
        lista.unshift(nuevoProductoInicio);
        console.log("Se agregó al inicio: " + nuevoProductoInicio);
    }

    // Eliminar el último elemento con pop y guardarlo en una variable
    const productoEliminado = lista.pop();
    console.log("Se ha eliminado el elemento: " + productoEliminado);
    alert("Se ha eliminado el elemento: " + productoEliminado);
}

// Función para buscar un elemento con includes e indexOf
function buscarProductoEnCatalogo(lista, nombreProducto) {
    if (lista.includes(nombreProducto)) {
        const indice = lista.indexOf(nombreProducto);
        console.log("El producto '" + nombreProducto + "' existe y se encuentra en el índice: " + indice);
        alert("El producto '" + nombreProducto + "' existe y está en la posición (índice): " + indice);
        return indice;
    } else {
        console.log("El producto '" + nombreProducto + "' no se encuentra en el catálogo.");
        alert("El producto '" + nombreProducto + "' no existe en el catálogo.");
        return -1;
    }
}

// Función para actualizar un elemento en un índice específico usando splice
function actualizarProductoPorIndice(lista) {
    const productoAReemplazar = prompt(
        "Catálogo actual: " + lista.join(", ") + "\nIngresá el nombre exacto del producto que querés reemplazar:"
    );

    if (productoAReemplazar !== null && productoAReemplazar !== "") {
        const indice = buscarProductoEnCatalogo(lista, productoAReemplazar);

        if (indice !== -1) {
            const productoNuevo = prompt("Ingresá el nuevo nombre para reemplazar a '" + productoAReemplazar + "':");
            if (productoNuevo !== null && productoNuevo !== "") {
                lista.splice(indice, 1, productoNuevo);
                console.log("Se actualizó el índice " + indice + " con el producto: " + productoNuevo);
                alert("Se reemplazó '" + productoAReemplazar + "' por '" + productoNuevo + "'.");
            }
        }
    }
}

// Función para simular la selección de productos hacia el carrito
function simularCompra(listaCatalogo, listaCarrito) {
    let continuar = "si";

    while (continuar === "si") {
        const seleccion = prompt(
            "Productos disponibles: " + listaCatalogo.join(", ") + "\nEscribí el nombre del producto que querés agregar al carrito:"
        );

        if (seleccion !== null && seleccion !== "") {
            if (listaCatalogo.includes(seleccion)) {
                listaCarrito.push(seleccion);
                console.log("Agregado al carrito: " + seleccion);
                alert("Agregaste '" + seleccion + "' al carrito.");
            } else {
                alert("Ese producto no está en el catálogo. Respetá mayúsculas y minúsculas.");
            }
        }

        const respuesta = prompt("¿Querés agregar otro producto al carrito? (si / no)");
        if (respuesta !== null) {
            continuar = respuesta.toLowerCase();
        } else {
            continuar = "no";
        }
    }
}

// Función flecha para mostrar el resumen final del carrito
const mostrarResumenCarrito = (listaCarrito) => {
    if (listaCarrito.length === 0) {
        console.log("El carrito quedó vacío.");
        alert("No agregaste productos al carrito.");
    } else {
        mostrarListaProductos(listaCarrito, "Resumen del Carrito (" + listaCarrito.length + " productos)");
        alert("Compra finalizada. Total de productos: " + listaCarrito.length + "\nDetalle: " + listaCarrito.join(", "));
    }
};

// Función principal que ejecuta el flujo del simulador
function iniciarSimulador() {
    alert("Bienvenido al Simulador de Tienda - Pre-entrega 4");

    // 1. Mostrar catálogo inicial
    mostrarListaProductos(catalogoProductos, "Catálogo Inicial");

    // 2. Manipulación dinámica de extremos (push, unshift, pop)
    gestionarNovedadesCatalogo(catalogoProductos);
    mostrarListaProductos(catalogoProductos, "Catálogo luego de novedades");

    // 3. Búsqueda y validación (includes e indexOf)
    const productoBuscado = prompt(
        "Catálogo actual: " + catalogoProductos.join(", ") + "\nIngresá el nombre de un producto para buscar:"
    );
    if (productoBuscado !== null && productoBuscado !== "") {
        buscarProductoEnCatalogo(catalogoProductos, productoBuscado);
    }

    // 4. Actualización por índice (splice)
    actualizarProductoPorIndice(catalogoProductos);
    mostrarListaProductos(catalogoProductos, "Catálogo Actualizado");

    // 5. Simulación de compra en carrito y reporte final
    simularCompra(catalogoProductos, carritoCompras);
    mostrarResumenCarrito(carritoCompras);
}

// Ejecución del programa
iniciarSimulador();
