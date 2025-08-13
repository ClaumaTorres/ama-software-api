// Controlador de usuarios y autenticación
const conex = require('../config/Conex');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const JWT_SECRET = 'ama_software_secret';

exports.login = (req, res) => {
  const { correo, password } = req.body;
  conex.query('SELECT * FROM usuarios WHERE correo = ?', [correo], (err, results) => {
    if (err) return res.status(500).json({ error: 'Error en el servidor' });
    if (results.length === 0) return res.status(401).json({ error: 'Usuario no encontrado' });
    const usuario = results[0];
    if (usuario.password !== password) {
      return res.status(401).json({ error: 'Contraseña incorrecta' });
    }
    // Si usas bcrypt, descomenta la siguiente línea y comenta la anterior
    // if (!bcrypt.compareSync(password, usuario.password)) return res.status(401).json({ error: 'Contraseña incorrecta' });
    const token = jwt.sign({ id: usuario.id_usuario, rol: usuario.rol }, JWT_SECRET, { expiresIn: '8h' });
    res.json({ token, usuario });
  });
};

exports.listar = (req, res) => {
  conex.query('SELECT * FROM usuarios', (err, results) => {
    if (err) return res.status(500).json({ error: 'Error en el servidor' });
    res.json(results);
  });
};

exports.crear = (req, res) => {
  const { nombre, apellido, correo, telefono, password, rol, estado, id_sede } = req.body;
  // const hash = bcrypt.hashSync(password, 10);
  conex.query('INSERT INTO usuarios SET ?', {
    nombre, apellido, correo, telefono, password, rol, estado, id_sede
  }, (err, result) => {
    if (err) return res.status(500).json({ error: 'Error al crear usuario' });
    res.json({ id: result.insertId });
  });
};

exports.actualizar = (req, res) => {
  const { id_usuario, nombre, apellido, correo, telefono, password, rol, estado, id_sede } = req.body;
  conex.query('UPDATE usuarios SET ? WHERE id_usuario = ?', [{ nombre, apellido, correo, telefono, password, rol, estado, id_sede }, id_usuario], (err) => {
    if (err) return res.status(500).json({ error: 'Error al actualizar usuario' });
    res.json({ ok: true });
  });
};

exports.borrar = (req, res) => {
  const { id } = req.params;
  conex.query('DELETE FROM usuarios WHERE id_usuario = ?', [id], (err) => {
    if (err) return res.status(500).json({ error: 'Error al borrar usuario' });
    res.json({ ok: true });
  });
};
