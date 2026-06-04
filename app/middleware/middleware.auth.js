import jws from 'jsonwebtoken';

const SECRET = 'mi_clave_secreta_123';

export const verificacionToken = (req, res, next) => {
    try {
        //leer header
        const authHeaader = req.headers.authorization;
        if (!authHeaader) {
            return res.status(401).json({ message: 'Token no proporcionado' });
        }

        //separar token
        const token = authHeaader.split(' ')[1];

        //verificar token
        const decoded = jws.verify(token, SECRET);

        //agregar datos de usuario
        req.usuario = decoded;

        //continuar con la siguiente función
        next();
    } catch (error) {
        console.error('Error en verificación de token:', error);
        res.status(401).json({ message: 'Token inválido' });
    }
};