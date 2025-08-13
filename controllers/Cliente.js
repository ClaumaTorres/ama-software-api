// Controlador de clientes
const conex = require('../config/Conex');

exports.listar = (req, res) => {
  conex.query('SELECT * FROM clientes', (err, results) => {
    if (err) return res.status(500).json({ error: 'Error en el servidor' });
    res.json(results);
  });
};

exports.crear = (req, res) => {
  const { nombre, apellido, correo, telefono, direccion } = req.body;
  conex.query('INSERT INTO clientes SET ?', { nombre, apellido, correo, telefono, direccion }, (err, result) => {
    if (err) return res.status(500).json({ error: 'Error al crear cliente' });
    res.json({ id: result.insertId });
  });
};

exports.actualizar = (req, res) => {
  const { id_cliente, nombre, apellido, correo, telefono, direccion } = req.body;
  conex.query('UPDATE clientes SET ? WHERE id_cliente = ?', [{ nombre, apellido, correo, telefono, direccion }, id_cliente], (err) => {
    if (err) return res.status(500).json({ error: 'Error al actualizar cliente' });
    res.json({ ok: true });
  });
};

exports.borrar = (req, res) => {
  const { id } = req.params;
  conex.query('DELETE FROM clientes WHERE id_cliente = ?', [id], (err) => {
    if (err) return res.status(500).json({ error: 'Error al borrar cliente' });
    res.json({ ok: true });
  });
};
