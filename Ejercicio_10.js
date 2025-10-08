const edades = [ 19 , 25 , 32 , 17 ];

function verificarMayoresDeEdad(_edades){
    let Mayor_de_edad = true;
    _edades.forEach(edad => {
        if (edad < 18){
            Mayor_de_edad = false;
        }});
    return Mayor_de_edad;
};

const resultado = verificarMayoresDeEdad(edades); 
console.log(resultado);