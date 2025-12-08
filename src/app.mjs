import express from 'express';
import {fileURLToPath} from 'url';
import path from 'path';
import expressLayouts from 'express-ejs-layouts';
import methodOverride from 'method-override';
import connectDB from './config/dbConfig.mjs';
import paisesRoutes from './routes/paisesRoutes.mjs';
import dotenv from 'dotenv';

dotenv.config();

const app = express(); // Instancia de express
const PORT = process.env.PORT || 3000; // Puerto
const __dirname = path.dirname(fileURLToPath(import.meta.url)); // __dirname se debe definir en (ES Modules) o con ("type": "module")

app.set('view engine', 'ejs'); // Establece el motor de vista
app.set('views', path.join(__dirname, 'views')); // Establece la carpeta donde estan los .ejs

app.use(express.static(path.join(__dirname, '../public'))); // Archivos estaticos

app.use(expressLayouts); // Activar el middleware
app.set('layout', 'layout'); // Archivo base de layout

app.use(express.json()); // Procesa un cuerpo json y retorna req.body como objeto js
app.use(express.urlencoded({ extended: true })); // Procesa un cuerpo enviado por formulario html y retorna req.body como objeto js

app.use(methodOverride('_method')); // Para los formularios de editar y eliminar

await connectDB(); // Conexion a base de datos

app.listen(PORT, ()=>{console.log(`Servidor online: http://localhost:${PORT}/`);}); // Levanta el servidor

// ########## ENDPOINTS ########## //

app.get('/', (req, res)=>{
    res.status(200).render('enConstruccion', {
        title: 'Home',
        mainCss: '/css/enConstruccion.css'
    });
}); // Ruta Home

app.get('/about', (req, res)=>{
    res.status(200).render('enConstruccion', {
        title: 'About',
        mainCss: '/css/enConstruccion.css'
    });
}); // Ruta About

app.use('/paises', paisesRoutes); // Ruta de paises

app.use((req, res)=>{
    res.status(404).render('error404', {
        title: 'Error404',
        mainCss: '/css/error404.css'
    });
}); // Ruta no encontrada