export async function fnEntregarPaisesDesdeApi(){

    try {
        const response = await fetch('https://restcountries.com/v3.1/region/america'); // fetch() retorna una Promise que se resuelve en un objeto de tipo Response
        if (!response.ok) {
            throw new Error('Error en la respuesta');
        }
        const paises = await response.json(); // .json() es un metodo del objeto response. Convierte el cuerpo de la respuesta HTTP en un objeto JS
        return paises;

    } catch(error) {
        console.error(error);
    }

} // Retorna todos los paises de la API consultada

export async function fnEntregarPaisesFiltrados(){

    const paises = await fnEntregarPaisesDesdeApi();
    const paisesFiltrados = paises.filter((pais)=>{
        if (pais.languages.spa){
            return true;
        }
    });
    return paisesFiltrados;

} // Retorna paises de habla española (languages: spa)

export async function fnEntregarPaisesSaneados(){

    const paisesFiltrados = await fnEntregarPaisesFiltrados();
    const paisesSaneados = paisesFiltrados.map((pais)=>{

        let valor;
        if (pais.gini){
            const claves = Object.keys(pais.gini); // Array de claves en formato string
            claves.sort((a,b)=>{b-a}); // Ordena de mayor a menor
            valor = pais.gini[claves[0]]; // Valor de la clave mas actual (en años)
        }

        return {
            nameCountry: pais.name.common ? pais.name.common : 'desconocido',
            capital: pais.capital,
            borders: pais.borders,
            area: pais.area,
            maps: pais.maps.googleMaps,
            population: pais.population,
            gini: valor,
            timezones: pais.timezones,
            flags: pais.flags.png,
            creator: 'API'
        }
        
    });
    return paisesSaneados;

} // Retorna paises con campos reducidos