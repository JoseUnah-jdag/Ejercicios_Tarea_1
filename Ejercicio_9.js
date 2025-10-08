function cargarDatos(){
    return new Promise(function (resolve) {
        setTimeout(() => {
                resolve("Datos cargados correctamente");
        }, 2000)
    })
}

cargarDatos().then((mensaje) => {console.log(mensaje);});