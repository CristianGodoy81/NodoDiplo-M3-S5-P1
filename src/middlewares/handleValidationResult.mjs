import {validationResult} from 'express-validator';

export const handleValidationResult = (req, res, next)=>{

    console.log("\n### Entramos al middleware handleValidationResult() ###\n");

    const result = validationResult(req);

    if(!result.isEmpty()){

        console.log(result);

        if(req.method === 'POST'){
            return res.status(400).render('paises/agregarPais', {
                title: 'Agregar',
                mainCss: '/css/formPais.css',
                formData: req.body,
                errors: result.errors
            });
        }

        if(req.method === 'PUT'){
            return res.status(400).render('paises/editarPais', {
                title: 'Editar',
                mainCss: '/css/formPais.css',
                formData: req.body,
                errors: result.errors
            });
        }
    }

    console.log("next()");
    next();

}