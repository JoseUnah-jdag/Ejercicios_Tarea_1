const personas = [{
            id: 1,
            nombre: "Juan",
        },
        {
            id: 2,
            nombre: "Maria",
        }];

const obtenerUsuario = (id) => {
    return new Promise(function (resolve, reject) {

        setTimeout(() => {
            if (id!=null) {
                resolve(
                    personas.find((persona) => persona.id === id)
                )
            } else {
                reject('Error')
            }
        }, 2000)
    })
}

async function obtenerDatos() {
    try {
        const persona1 = await obtenerUsuario(1);
        const persona2 = await obtenerUsuario(2); 
        console.log("Usuarios cargados: "+persona1.nombre + " y " + persona2.nombre);
    } catch (error) {
        console.error("Fallo:", error); 
    }
}

obtenerDatos();