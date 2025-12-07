import mongoose from 'mongoose';

const paisSchema = new mongoose.Schema({

    nameCountry: {type: String, require: true},
    capital: {type: [String], default: []},
    borders: {type: [String], default: []},
    area: {type: Number},
    maps: {type: String},
    population: {type: Number},
    gini: {type: Number},
    timezones: {type: [String], default: []},
    flags: {type: String},
    creator: {type: String, require: true},
    
    createdAt: {type: Date, default: Date.now},
    coleccion: {type: String, default: 'paises', inmutable: true}
    
});

export default mongoose.model('Pais', paisSchema, 'Grupo-06');