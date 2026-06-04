import pool from '../config/db.js'

// Controlador para obtener todos los usuarios
export const listarUsuarios = async (req, res) => {
    try {
        const [rows] = await pool.query('SELECT * FROM usuarios');
        res.json(rows);
    } catch (error) {
        console.error('Error al listar usuarios:', error);
        res.status(500).json({ error: 'Error al listar usuarios' });
    }
};

// Controlador para obtener un usuario por ID
export const obtenerUsuario = async (req, res) => {
    try {
        const { id } = req.params;
        const [rows] = await pool.query(
            'SELECT * FROM usuarios WHERE id = ?', 
            [id]);   
        if (rows.length === 0) {
            return res.status(404).json({ error: 'Usuario no encontrado' });
        }
        res.json(rows[0]);
    } catch (error) {
        console.error('Error al obtener usuario:', error);
        res.status(500).json({ error: 'Error al obtener usuario' });
    }
};  

// Controlador para crear un nuevo usuario      
export const crearUsuario = async (req, res) => {
    try {
        const { nombre, email } = req.body;
        const [result] = await pool.query(
            'INSERT INTO usuarios (nombre, email) VALUES (?, ?)', 
            [nombre, email, password]);
        res.status(201).json({
             id: result.insertId, 
             nombre, 
             email });
    } catch (error) {
        console.error('Error al crear usuario:', error);
        res.status(500).json({ error: 'Error al crear usuario' });
    }   
};  

// Controlador para actualizar un usuario por ID
export const actualizarUsuario = async (req, res) => {
    try {
        const { id } = req.params;
        const { nombre, email } = req.body;
        await pool.query(
            'UPDATE usuarios SET nombre = ?, email = ? WHERE id = ?', 
            [nombre, email, id]);
            res.json({ message: 'usuario actualizado correctamente' });
        } catch (error) {
            console.error('Error al actualizar usuario:', error);
            res.status(500).json({ error: 'error.message' });
        }         
};  

// Controlador para eliminar un usuario por ID
export const eliminarUsuario = async (req, res) => {
    try {
        const { id } = req.params;
        await pool.query('DELETE FROM usuarios WHERE id = ?', [id]);
        res.json({ message: 'Usuario eliminado correctamente' });
    } catch (error) {
        console.error('Error al eliminar usuario:', error);
        res.status(500).json({ error: 'Error al eliminar usuario' });
    }   
};  

