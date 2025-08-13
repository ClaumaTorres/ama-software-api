// Controlador de categorías de productos
const conex = require('../config/Conex');

exports.listar = (req, res) => {
  conex.query('SELECT * FROM categorias_productos', (err, results) => {
    if (err) return res.status(500).json({ error: 'Error en el servidor' });
    res.json(results);
  });
};

exports.crear = (req, res) => {
  const { nombre } = req.body;
  conex.query('INSERT INTO categorias_productos SET ?', { nombre }, (err, result) => {
    if (err) return res.status(500).json({ error: 'Error al crear categoría' });
    res.json({ id: result.insertId });
  });
};

exports.actualizar = (req, res) => {
  const { id_categoria, nombre } = req.body;
  conex.query('UPDATE categorias_productos SET ? WHERE id_categoria = ?', [{ nombre }, id_categoria], (err) => {
    if (err) return res.status(500).json({ error: 'Error al actualizar categoría' });
    res.json({ ok: true });
  });
};

exports.borrar = (req, res) => {
  const { id } = req.params;
  conex.query('DELETE FROM categorias_productos WHERE id_categoria = ?', [id], (err) => {
    if (err) return res.status(500).json({ error: 'Error al borrar categoría' });
    res.json({ ok: true });
  });
};
