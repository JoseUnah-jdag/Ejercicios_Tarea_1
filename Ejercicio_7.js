const palabras = [ 'hola' , 'adiós' , 'hola' , 'gracias' , 'hola' , 'gracias' ];

function contarPalabras(_palabras){
    const palabrasTemp = [];
    _palabras.forEach(palabra => {
        if (!(palabrasTemp.find((objeto) => palabra in objeto))){
            palabrasTemp.push({[palabra]:0});
        };
    });
    palabrasTemp.forEach(palabra => {
        _palabras.forEach(_palabra => {
            if(_palabra in palabra){
                palabra[_palabra]+=1;
            }
        });
    });
    return palabrasTemp;
};

const resultado = contarPalabras (palabras); 
console.log(resultado);