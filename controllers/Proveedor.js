// Controlador de proveedores
const conex = require('../config/Conex');

exports.listar = (req, res) => {
  conex.query('SELECT * FROM proveedores', (err, results) => {
    if (err) return res.status(500).json({ error: 'Error en el servidor' });
    res.json(results);
  });
};

exports.crear = (req, res) => {
  const { tipo_identifica, num_documento, razon_social, nombre_contacto, telefono, correo, direccion, ciudad } = req.body;
  conex.query('INSERT INTO proveedores SET ?', { tipo_identifica, num_documento, razon_social, nombre_contacto, telefono, correo, direccion, ciudad }, (err, result) => {
    if (err) return res.status(500).json({ error: 'Error al crear proveedor' });
    res.json({ id: result.insertId });
  });
};

exports.actualizar = (req, res) => {
  const { id_proveedor, tipo_identifica, num_documento, razon_social, nombre_contacto, telefono, correo, direccion, ciudad } = req.body;
  conex.query('UPDATE proveedores SET ? WHERE id_proveedor = ?', [{ tipo_identifica, num_documento, razon_social, nombre_contacto, telefono, correo, direccion, ciudad }, id_proveedor], (err) => {
    if (err) return res.status(500).json({ error: 'Error al actualizar proveedor' });
    res.json({ ok: true });
  });
};

exports.borrar = (req, res) => {
  const { id } = req.params;
  conex.query('DELETE FROM proveedores WHERE id_proveedor = ?', [id], (err) => {
    if (err) return res.status(500).json({ error: 'Error al borrar proveedor' });
    res.json({ ok: true });
  });
};
