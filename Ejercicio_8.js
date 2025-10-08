const productos = [ 
    { nombre : 'Camisa' , categoria : 'ropa' , stock : 10 }, 
    { nombre : 'Pantalón' , categoria : 'ropa' , stock : 0 }, 
    { nombre : 'Televisor' , categoria : 'electrónica' , stock : 5 }
];

function filtrarDisponibles(_productos,_categoria){
    const productosTemp = [];
    _productos.forEach(_producto => {
        if(_producto.stock>0 && _producto.categoria===_categoria){
            productosTemp.push(_producto);
        };
    });
    return productosTemp;
};

const resultado = filtrarDisponibles(productos, 'ropa' ); 
console.log(resultado);