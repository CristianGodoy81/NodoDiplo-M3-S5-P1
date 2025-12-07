import Pais from '../models/paisModel.mjs';

class PaisesRepository {

    async agregar(datos){
        return await Pais.create(datos); // .create() crea uno o varios documentos. Recibe un objeto o un array de objetos
    } // (C)RUD - Retorna el documento creado o un array de documentos creados

    async obtenerPorId(id){
        return await Pais.findById(id); // .findById() busca por id
    } // C(R)UD - Retorna el documento
    async obtenerTodos(){
        return await Pais.find({coleccion:'paises'}); // .find() busca multiples documentos
    } // C(R)UD - Retorna un array de documentos

    async actualizar(id, datos){
        return await Pais.findByIdAndUpdate(id, datos, {new: true}); // .findByIdAndUpdate() busca por id y actualiza
    } // CR(U)D - Retorna el documento actualizado (gracias a {new: true})

    async eliminar(id){
        return await Pais.findByIdAndDelete(id); // .findByIdAndDelete() busca por id y elimina
    } // CRU(D) - Retorna el pais eliminado

}

export default new PaisesRepository;