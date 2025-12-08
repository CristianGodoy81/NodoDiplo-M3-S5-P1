import mongoose from 'mongoose';

export default async function connectDB(){

    try {
        await mongoose.connect(process.env.CONEXION_DB);
        console.log("Conexion exitosa a MongoDB");
        
    } catch(error) {
        console.error("Error al conectar a MongoDB: ", error);
        process.exit(1);
    }

} //