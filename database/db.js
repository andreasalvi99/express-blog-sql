const mysql = require("mysql2");

const connection = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: process.env.APP_PSW,
  database: "blog",
});

connection.connect((err) => {
  if (err) throw err;
  console.log("Connetted to MySQL");
});

module.exports = connection;
