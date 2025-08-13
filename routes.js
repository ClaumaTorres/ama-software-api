const express = require("express");
const router = express.Router();
const conex = require("./config/Conex");

//#region
router.get("/aprendiz/listar", (req, res) => {
  conex.query("Select * from aprendiz", (error, resultado) => {
    if (error) {
      throw error;
    } else {
      res.render("listar", { aprendiz: resultado });
    }
  });
});

//#endregion
router.get("/aprendiz/insertar", (req, res) => {
  res.render("insertar");
});

router.get("/Api", (req, res) => {
  const id = req.params.id;
  conex.query("Select * from aprendiz", (error, resultado) => {
    if (error) {
      throw error;
    } else {
      res.send(resultado);
    }
  });
});

router.get("/aprendiz/editar/:id", (req, res) => {
  const id = req.params.id;
  conex.query("Select * from aprendiz where id=?", [id], (error, resultado) => {
    if (error) {
      throw error;
    } else {
      res.render("editar", { aprendiz: resultado[0] });
    }
  });
});

router.get("/aprendiz/borrar/:id", (req, res) => {
  const id = req.params.id;
  conex.query("delete from aprendiz where id=?", [id], (error, resultado) => {
    if (error) {
      throw error;
    } else {
      res.redirect("/aprendiz/listar");
    }
  });
});


// Controladores
const Usuario = require('./controllers/Usuario');
const Sede = require('./controllers/Sede');
const Cliente = require('./controllers/Cliente');
const Proveedor = require('./controllers/Proveedor');
const CategoriaProducto = require('./controllers/CategoriaProducto');
const Producto = require('./controllers/Producto');
const Compra = require('./controllers/Compra');
const Venta = require('./controllers/Venta');
const Inventario = require('./controllers/Inventario');

// Autenticación
router.post('/login', Usuario.login);

// Usuarios
router.get('/usuarios', Usuario.listar);
router.post('/usuarios', Usuario.crear);
router.put('/usuarios', Usuario.actualizar);
router.delete('/usuarios/:id', Usuario.borrar);

// Sedes
router.get('/sedes', Sede.listar);
router.post('/sedes', Sede.crear);
router.put('/sedes', Sede.actualizar);
router.delete('/sedes/:id', Sede.borrar);

// Clientes
router.get('/clientes', Cliente.listar);
router.post('/clientes', Cliente.crear);
router.put('/clientes', Cliente.actualizar);
router.delete('/clientes/:id', Cliente.borrar);

// Proveedores
router.get('/proveedores', Proveedor.listar);
router.post('/proveedores', Proveedor.crear);
router.put('/proveedores', Proveedor.actualizar);
router.delete('/proveedores/:id', Proveedor.borrar);

// Categorías de productos
router.get('/categorias', CategoriaProducto.listar);
router.post('/categorias', CategoriaProducto.crear);
router.put('/categorias', CategoriaProducto.actualizar);
router.delete('/categorias/:id', CategoriaProducto.borrar);

// Productos
router.get('/productos', Producto.listar);
router.post('/productos', Producto.crear);
router.put('/productos', Producto.actualizar);
router.delete('/productos/:id', Producto.borrar);

// Compras y detalles
router.get('/compras', Compra.listar);
router.post('/compras', Compra.crear);
router.get('/compras/:id/detalles', Compra.listarDetalles);

// Ventas y detalles
router.get('/ventas', Venta.listar);
router.post('/ventas', Venta.crear);
router.get('/ventas/:id/detalles', Venta.listarDetalles);

// Inventario
router.get('/inventario', Inventario.listar);
router.get('/inventario/sede/:id_sede', Inventario.listarPorSede);

module.exports = router;
