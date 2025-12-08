import {Router} from 'express';
import {upload} from '../middlewares/uploadMiddleware.mjs';
import {
    agregarDesdeApiController,
    agregarController,
    dasboardController,
    obtenerPorIdController,
    editarController,
    eliminarController
} from '../controllers/paisesController.mjs';
import {validationRules} from '../middlewares/validationRules.mjs';
import {handleValidationResult} from '../middlewares/handleValidationResult.mjs';

const router = Router();

router.get('/agregarDesdeApi', agregarDesdeApiController); // Agrega paises desde API
router.get('/agregar', agregarController); // Muestra un formulario para agregar un pais
// router.post('/agregar', upload.single('flags'), validationRules(), handleValidationResult, agregarController); // Agrega un pais a la base de datos
router.post('/agregar', validationRules(), handleValidationResult, agregarController); // Agrega un pais a la base de datos

router.get('/dashboard', dasboardController); // Muestra el dashboard
router.get('/obtener/:id', obtenerPorIdController); // Muestra el detalle de un pais

router.get('/editar/:id', editarController); // Muestra el formulario para editar un pais
// router.put('/editar', upload.single('flags'), validationRules(), handleValidationResult, editarController); // Actualiza un pais de la base de datos
router.put('/editar', validationRules(), handleValidationResult, editarController); // Actualiza un pais de la base de datos

router.delete('/eliminar', eliminarController); // Elimina un pais de la base de datos

export default router;