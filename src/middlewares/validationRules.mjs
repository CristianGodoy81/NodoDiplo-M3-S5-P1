import {body} from 'express-validator';

// ##### ATENCION: NO MODIFICAR LOS MENSAJES DE ERROR ##### //
// ## Cada mensaje es verificado textualmente en el HTML ## //

export const validationRules = ()=>[

        body('nameCountry')
            .notEmpty().withMessage('Campo obligatorio')
            .isLength({min:3,max:90}).withMessage('Debe tener entre 3 y 90 caracteres')
            .trim(),
        
        body('capital')
            .custom((valueString)=>{
                const valueArray = valueString.split(',').map(element => element.trim()).filter(element => element.length > 0);
                if (!valueArray.every(element => element.length >=3 && element.length <= 90)){
                    throw new Error('Debe tener entre 3 y 90 caracteres');
                }
                return true;
            }),

        body('borders')
            .custom((valueString)=>{
                const valueArray = valueString.split(',').map(element => element.trim()).filter(element => element.length > 0);
                if (!valueArray.every(element => element.length == 3)){
                    throw new Error('Cada limite debe ser 3 letras en mayusculas');
                }
                return true;
            })
            .toUpperCase(),

        body('area')
            .custom((value)=>{
                if (value) {
                    if (value < 1) {
                        throw new Error('Debe ser un numero positivo');
                    }
                }
                return true;
            }),
        
        body('maps'),
        
        body('population')
            .custom((value)=>{
                if (value) {
                    if (value < 1) {
                        throw new Error('Debe ser un numero positivo');
                    }
                }
                return true;
            }),
        
        body('gini')
            .custom((value)=>{
                if (value) {
                    if (value < 0 || value > 100) {
                        throw new Error('Debe ser un numero entre 0 y 100');
                    }
                }
                return true;
            }),
        
        body('timezones'),
        
        body('flags').trim(),
        
        body('creator')
            .notEmpty().withMessage('Campo obligatorio').trim()

]