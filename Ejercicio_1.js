const datos = [ 
    { categoria:'fruta', nombre:'manzana' }, 
    { categoria:'verdura',nombre:'zanahoria' }, 
    { categoria:'fruta',nombre:'banana' }, 
    { categoria:'verdura',nombre:'lechuga' }
];

function agruparPorPropiedad(_datos, _propiedad) {
    datosTemp = {};
    _datos.forEach(dato => {
        if (!datosTemp[dato[_propiedad]]) {
            datosTemp[dato[_propiedad]] = [];
        }
        datosTemp[dato[_propiedad]].push(dato);
    });   
    return datosTemp;
}

const resultado = agruparPorPropiedad(datos,'categoria');
console.log(resultado);