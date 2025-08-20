import mysql from "mysql2/promise";

const db = mysql.createPool({
  host: "localhost",
  user: "hgbaby",
  password: "hgbaby",
  database: "db_hg",
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
});

export default db;
