// Controlador de sedes
const conex = require('../config/Conex');

exports.listar = (req, res) => {
  conex.query('SELECT * FROM sedes', (err, results) => {
    if (err) return res.status(500).json({ error: 'Error en el servidor' });
    res.json(results);
  });
};

exports.crear = (req, res) => {
  const { nombre, direccion, ciudad, telefono, correo } = req.body;
  conex.query('INSERT INTO sedes SET ?', { nombre, direccion, ciudad, telefono, correo }, (err, result) => {
    if (err) return res.status(500).json({ error: 'Error al crear sede' });
    res.json({ id: result.insertId });
  });
};

exports.actualizar = (req, res) => {
  const { id_sede, nombre, direccion, ciudad, telefono, correo } = req.body;
  conex.query('UPDATE sedes SET ? WHERE id_sede = ?', [{ nombre, direccion, ciudad, telefono, correo }, id_sede], (err) => {
    if (err) return res.status(500).json({ error: 'Error al actualizar sede' });
    res.json({ ok: true });
  });
};

exports.borrar = (req, res) => {
  const { id } = req.params;
  conex.query('DELETE FROM sedes WHERE id_sede = ?', [id], (err) => {
    if (err) return res.status(500).json({ error: 'Error al borrar sede' });
    res.json({ ok: true });
  });
};
