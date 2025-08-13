// Controlador de ventas y detalle de ventas
const conex = require('../config/Conex');

exports.listar = (req, res) => {
  conex.query('SELECT * FROM ventas', (err, results) => {
    if (err) return res.status(500).json({ error: 'Error en el servidor' });
    res.json(results);
  });
};

exports.crear = (req, res) => {
  const { fecha, total, id_cliente, id_usuario, id_sede, detalles } = req.body;
  conex.query('INSERT INTO ventas SET ?', { fecha, total, id_cliente, id_usuario, id_sede }, (err, result) => {
    if (err) return res.status(500).json({ error: 'Error al crear venta' });
    const id_venta = result.insertId;
    // Insertar detalles
    if (Array.isArray(detalles)) {
      detalles.forEach(det => {
        conex.query('INSERT INTO detalle_ventas SET ?', { id_venta, ...det }, (err) => {
          if (err) console.log('Error al insertar detalle venta:', err);
        });
      });
    }
    res.json({ id: id_venta });
  });
};

exports.listarDetalles = (req, res) => {
  const { id } = req.params;
  conex.query('SELECT * FROM detalle_ventas WHERE id_venta = ?', [id], (err, results) => {
    if (err) return res.status(500).json({ error: 'Error en el servidor' });
    res.json(results);
  });
};
