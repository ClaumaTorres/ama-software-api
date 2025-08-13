// Controlador de productos
const conex = require('../config/Conex');

exports.listar = (req, res) => {
  conex.query('SELECT * FROM productos', (err, results) => {
    if (err) return res.status(500).json({ error: 'Error en el servidor' });
    res.json(results);
  });
};

exports.crear = (req, res) => {
  const { nombre, descripcion, precio_venta, costo, estado, stock, id_categoria, id_proveedor } = req.body;
  conex.query('INSERT INTO productos SET ?', { nombre, descripcion, precio_venta, costo, estado, stock, id_categoria, id_proveedor }, (err, result) => {
    if (err) return res.status(500).json({ error: 'Error al crear producto' });
    res.json({ id: result.insertId });
  });
};

exports.actualizar = (req, res) => {
  const { id_producto, nombre, descripcion, precio_venta, costo, estado, stock, id_categoria, id_proveedor } = req.body;
  conex.query('UPDATE productos SET ? WHERE id_producto = ?', [{ nombre, descripcion, precio_venta, costo, estado, stock, id_categoria, id_proveedor }, id_producto], (err) => {
    if (err) return res.status(500).json({ error: 'Error al actualizar producto' });
    res.json({ ok: true });
  });
};

exports.borrar = (req, res) => {
  const { id } = req.params;
  conex.query('DELETE FROM productos WHERE id_producto = ?', [id], (err) => {
    if (err) return res.status(500).json({ error: 'Error al borrar producto' });
    res.json({ ok: true });
  });
};
