const elementos = [ 
    {id:1,nombre:'A'}, 
    {id:2,nombre:'B'}, 
    {id:1,nombre:'A'} 
];

function eliminarDuplicados(_elementos,_propiedad){
    const elementosTemp = [];
    _elementos.forEach(elemento => {
        if (!(elementosTemp.find((objeto) => objeto[_propiedad] === elemento[_propiedad]))){
            elementosTemp.push(elemento);
        };
    });   
    return elementosTemp;
};

const resultado = eliminarDuplicados(elementos,'id');
console.log(resultado);