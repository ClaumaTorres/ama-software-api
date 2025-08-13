// Controlador de inventario
const conex = require('../config/Conex');

exports.listar = (req, res) => {
  conex.query('SELECT * FROM inventario', (err, results) => {
    if (err) return res.status(500).json({ error: 'Error en el servidor' });
    res.json(results);
  });
};

exports.listarPorSede = (req, res) => {
  const { id_sede } = req.params;
  conex.query('SELECT * FROM inventario WHERE id_sede = ?', [id_sede], (err, results) => {
    if (err) return res.status(500).json({ error: 'Error en el servidor' });
    res.json(results);
  });
};
