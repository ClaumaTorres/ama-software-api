const mysql = require("mysql");
const conex = mysql.createConnection({
  host: "127.0.0.1",
  port: "3306",
  user: "root",
  password: "13102016",
  database: "ama_software",
});

conex.connect((error) => {
  if (error) {
    console.error("Error de conexion en Mysql => paso esto:" + error);
    return;
  }
  console.log("La conexion fue exitosa");
});

module.exports = conex;
