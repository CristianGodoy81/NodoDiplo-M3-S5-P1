// ### SIN USO TEMPORALMENTE ### //
import multer from 'multer';

const storage = multer.diskStorage({

    destination: (req, file, cb)=>{
        cb(null, 'public/uploads/'); // carpeta donde se guardará
    },

    filename: (req, file, cb)=>{
        cb(null, Date.now() + '-' + file.originalname); // nombre final
    }

});

export const upload = multer({ storage });