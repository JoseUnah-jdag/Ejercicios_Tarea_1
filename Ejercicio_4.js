const persona = {nombre:'Luis',edad:30};

function modificaPersona(_persona, _nombre){
    return {nombre:_nombre, edad:_persona.edad+1};
}; 

const nuevaPersona = modificaPersona(persona,'Carlos');

console.log(nuevaPersona);