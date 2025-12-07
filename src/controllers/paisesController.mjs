import {fnEntregarPaisesSaneados} from '../services/funciones.mjs';
import {
    agregarPais,
    obtenerPais,
    obtenerTodosLosPaises,
    actualizarPais,
    eliminarPais
} from '../services/paisesService.mjs';

export async function agregarDesdeApiController(req, res){

    try{
        const paisesSaneados = await fnEntregarPaisesSaneados();
        await agregarPais(paisesSaneados);
        return res.redirect('/paises/dashboard');

    }catch(error){
        console.error("\n##### El error esta en agregarDesdeApiController() #####\n\n", error);
        return res.status(500).render('error500', {
            title: 'error500',
            mainCss: '/css/error500.css'
        });
    }

} // Agregar paises desde Api - checked

export async function agregarController(req, res){

    if(req.method === 'GET'){
        return res.status(200).render('paises/agregarPais', {
            title: 'Agregar',
            mainCss: '/css/formPais.css',
            formData: null,
            errors: null
        });
    }

    if(req.method === 'POST'){
        try{
            const data = req.body;
            // String to Array - Sanitisacion - Se eliminan string vacios
            data.capital = data.capital.split(',').map(elemento=>elemento.trim()).filter(Boolean);
            data.borders = data.borders.split(',').map(e=>e.trim()).filter(Boolean);
            data.timezones = data.timezones.split(',').map(e=>e.trim()).filter(Boolean);
            if(req.file){
                data.flags = req.file.path;
                // Punto de partida: "public\\uploads\\1764872047139-ejemplo.png"
                data.flags = data.flags.replace('public', ''); // .replace(patron, reemplazo)
                data.flags = data.flags.replace(/\\/g, '/'); // Con expresion regular
                // Objetivo: "/uploads/1764872047139-ejemplo.png"
            }
            await agregarPais(data);
            return res.redirect('/paises/dashboard');

        }catch(error){
            console.error("\n##### El error esta en agregarController() #####\n\n", error);
            return res.status(500).render('error500', {
                title: 'error500',
                mainCss: '/css/error500.css'
            });
        }
    }

    return res.status(405).render('error405', {
        title: 'error405',
        mainCss: '/css/error405.css'
    });

} // Agregar paises desde formulario - checked

export async function dasboardController(req, res){

    try{
        const paises = await obtenerTodosLosPaises();
        return res.status(200).render('dashboard', {
            title: 'Dashboard',
            mainCss: '/css/dashboard.css',
            paises: paises
        });

    }catch(error){
        console.error("\n##### El error esta en dasboardController() #####\n\n", error);
        return res.status(500).render('error500', {
            title: 'error500',
            mainCss: '/css/error500.css'
        });
    }

} // Dasboard - checked

export async function obtenerPorIdController(req, res){

    try{
        const pais = await obtenerPais(req.params.id);
        if(!pais){
            return res.status(404).render('error404', {
                title: 'Pais no encontrado',
                mainCss: '/css/error404.css',
                msg: 'No pudimos encontrar el pais solicitado'
            });
        }
        return res.status(200).render('paises/detallePais', {
            title: 'Detalle',
            mainCss: '/css/detallePais.css',
            pais: pais
        });

    }catch(error){
        console.error("\n##### El error esta en obtenerPorIdController() #####\n\n", error);
        return res.status(500).render('error500', {
            title: 'error500',
            mainCss: '/css/error500.css'
        });
    }

} // Obtener un pais - checked

export async function editarController(req, res){

    if(req.method === 'GET'){
        const pais = await obtenerPais(req.params.id);
        if(!pais){
            return res.status(404).render('error404', {
                title: 'Pais no encontrado',
                mainCss: '/css/error404.css',
                msg: 'No pudimos encontrar el pais solicitado'
            });
        }
        pais.capital = pais.capital.join(', '); // Array to String
        pais.borders = pais.borders.join(', ');
        pais.timezones = pais.timezones.join(', ');
        return res.status(200).render('paises/editarPais', {
            title: 'Editar',
            mainCss: '/css/formPais.css',
            formData: pais,
            errors: null
        });
    } // Muestra el formulario para editar

    if(req.method === 'PUT'){
        try{
            const id = req.body.pais_id;
            const data = req.body;
            // String to Array - Sanitisacion - Se eliminan string vacios
            data.capital = data.capital.split(',').map(elemento=>elemento.trim()).filter(Boolean);
            data.borders = data.borders.split(',').map(e=>e.trim()).filter(Boolean);
            data.timezones = data.timezones.split(',').map(e=>e.trim()).filter(Boolean);
            if(req.file){
                data.flags = req.file.path;
                // Punto de partida: "public\\uploads\\1764872047139-gitHub.png"
                data.flags = data.flags.replace('public', ''); // .replace(patron, reemplazo)
                data.flags = data.flags.replace(/\\/g, '/'); // Con expresion regular
                // Objetivo: "/uploads/1764872047139-gitHub.png"
            }
            await actualizarPais(id, data);
            return res.redirect('/paises/dashboard');

        }catch(error){
            console.error("\n##### El error esta en editarController() #####\n\n", error);
            return res.status(500).render('error500', {
                title: 'error500',
                mainCss: '/css/error500.css'
            });
        }
    } // Impacta la edicion en base de datos

    return res.status(405).render('error405', {
        title: 'error405',
        mainCss: '/css/error405.css'
    });

} // Editar un pais - checked

export async function eliminarController(req, res){

    try{
        const id = req.body.pais_id;
        await eliminarPais(id);
        return res.redirect('/paises/dashboard');

    }catch(error){
        console.error("\n##### El error esta en eliminarController() #####\n\n", error);
        return res.status(500).render('error500', {
            title: 'error500',
            mainCss: '/css/error500.css'
        });
    }

} // Elimina un pais - checked