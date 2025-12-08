// ### POPULACION ### //
function fnPaisesOrdenadosPorPopulation(paises){
    return paises.filter(pais=>pais.population?true:false).sort((paisA,paisB)=>paisA.population-paisB.population); // Retorna paises con population valida, ordenados de menor a mayor
}

export function fnPaisMinPopulation(paises){
    return fnPaisesOrdenadosPorPopulation(paises)[0]; // Retorna el pais con menor poblacion

/*  ### REFACTORIZACION ###

    let paisMinPopulation = '';
    let minPopulation = 0;
    let maxPopulation = 0;

    paises.forEach(pais=>{
        if(pais.population){
            if(pais.population > maxPopulation){
                maxPopulation = pais.population;
            } 
        }
    });

    minPopulation = maxPopulation;

    paises.forEach(pais=>{
        if(pais.population){
            if(pais.population < minPopulation){
                minPopulation = pais.population;
                paisMinPopulation = pais.nameCountry;
            } 
        }
    });
    return paisMinPopulation; */
}

export function fnPaisMaxPopulation(paises){
    const paisesOrd = fnPaisesOrdenadosPorPopulation(paises);
    return paisesOrd[paisesOrd.length-1]; // Retorna el pais de mayor poblacion
}

export function fnSumaPopulation(paises){
    return paises.reduce((acumulador, pais)=>{
        acumulador = acumulador + pais.population;
        return acumulador;
    },0)
}
// ### FIN POPULATION ### //

// ### AREA ### //
function fnPaisesOrdenadosPorArea(paises){
    return paises.filter(pais=>pais.area?true:false).sort((paisA,paisB)=>paisA.area-paisB.area); // Retorna paises con area valida, ordenados de menor a mayor
}

export function fnPaisMinArea(paises){
    return fnPaisesOrdenadosPorArea(paises)[0]; // Retorna el pais de menor area
}

export function fnPaisMaxArea(paises){
    const paisesOrd = fnPaisesOrdenadosPorArea(paises);
    return paisesOrd[paisesOrd.length-1]; // Retorna el pais de mayor area
}

export function fnSumaArea(paises){
    return paises.reduce((acumulador, pais)=>{
        acumulador = acumulador + pais.area;
        return acumulador;
    },0)
}
// ### FIN AREA ### //

// ### GINI ### //
function fnPaisesOrdenadosPorGini(paises){
    return paises.filter(pais=>{
        if(pais.gini !== undefined && pais.gini !== null){
            return true;
        }
    }).sort((paisA,paisB)=>paisA.gini-paisB.gini); // Retorna paises con gini valido, ordenados de menor a mayor
}

export function fnPaisMinGini(paises){
    return fnPaisesOrdenadosPorGini(paises)[0]; // Retorna el pais con mas bajo indice gini
}

export function fnPaisMaxGini(paises){
    const paisesOrd = fnPaisesOrdenadosPorGini(paises);
    return paisesOrd[paisesOrd.length-1]; // Retorna el pais con mayor indice gini
}

export function fnPromedioGini(paises){
    let contador = 0;
    let acumulador = 0;
    for(let pais of paises){
        if(pais.gini){
            contador ++;
            acumulador += pais.gini;
        }
    }
    return (acumulador / contador).toFixed(2);
}
// ### FIN GINI ### //