const notas = [ 
    {valor:90,peso:0.5}, 
    {valor:80,peso:0.3}, 
    {valor:70,peso:0.2 } 
];

function promedioPonderado(notas){
    let promedioPonderado=0;
    for (let i=0; i<notas.length;i++){
        promedioPonderado+=notas[i].valor*notas[i].peso;
    }
    return promedioPonderado;
};

const resultado =promedioPonderado(notas);
console.log(resultado);