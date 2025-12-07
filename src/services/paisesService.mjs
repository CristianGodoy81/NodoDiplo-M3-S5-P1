import paisesRepository from '../repositories/paisesRepository.mjs';

export async function agregarPais(datos) {
    return await paisesRepository.agregar(datos);
}

export async function obtenerPais(id) {
    return await paisesRepository.obtenerPorId(id);
}

export async function obtenerTodosLosPaises() {
    return await paisesRepository.obtenerTodos();
}

export async function actualizarPais(id, datos) {
    return await paisesRepository.actualizar(id, datos);
}

export async function eliminarPais(id) {
    return await paisesRepository.eliminar(id);
}