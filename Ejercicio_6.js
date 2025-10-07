const lista1 = [ 'manzana' , 'pera' , 'banana' ]; 
const lista2 = [ 'pera' , 'uva' , 'manzana' , 'sandía' ];

function combinarListasSinRepetir(_lista1, _lista2) {
    const elementosTemp = [];
    _lista1.forEach(elemento => {
        if (!(elementosTemp.find((objeto) => objeto === elemento))){
            elementosTemp.push(elemento);
        };
    });  

    _lista2.forEach(elemento => {
        if (!(elementosTemp.find((objeto) => objeto === elemento))){
            elementosTemp.push(elemento);
        };
    });  

    return elementosTemp;
};

const resultado = combinarListasSinRepetir(lista1, lista2); 
console.log(resultado);