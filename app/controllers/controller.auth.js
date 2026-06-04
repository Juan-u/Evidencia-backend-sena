import jwt from "jsonwebtoken";

// Función para generar un token JWT
const SECRET = 'mi_clave_secreta_123'; 

export const login = async (req, res) => {
    const { email, password } = req.body;

    if (usuario != 'admin' || password != '1234') { 
        return res.status(401).json({ message: 'Credenciales incorectas' });
    }
        const token = 
        jwt.sign({ usuario},
            { expiresIn: '2h'});

            res.json({ token });
}   catch (error) {
    console.error('Error en login:', error);
    res.status(500).json({ message: 'Error en el servidor' });
}

   