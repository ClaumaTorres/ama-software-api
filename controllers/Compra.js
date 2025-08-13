// Controlador de compras y detalle de compras
const conex = require('../config/Conex');

exports.listar = (req, res) => {
  conex.query('SELECT * FROM compras', (err, results) => {
    if (err) return res.status(500).json({ error: 'Error en el servidor' });
    res.json(results);
  });
};

exports.crear = (req, res) => {
  const { fecha, total, id_proveedor, id_usuario, id_sede, detalles } = req.body;
  conex.query('INSERT INTO compras SET ?', { fecha, total, id_proveedor, id_usuario, id_sede }, (err, result) => {
    if (err) return res.status(500).json({ error: 'Error al crear compra' });
    const id_compra = result.insertId;
    // Insertar detalles
    if (Array.isArray(detalles)) {
      detalles.forEach(det => {
        conex.query('INSERT INTO detalle_compras SET ?', { id_compra, ...det }, (err) => {
          if (err) console.log('Error al insertar detalle compra:', err);
        });
      });
    }
    res.json({ id: id_compra });
  });
};

exports.listarDetalles = (req, res) => {
  const { id } = req.params;
  conex.query('SELECT * FROM detalle_compras WHERE id_compra = ?', [id], (err, results) => {
    if (err) return res.status(500).json({ error: 'Error en el servidor' });
    res.json(results);
  });
};
