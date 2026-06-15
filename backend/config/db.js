const { Pool } = require("pg");

const pool = new Pool({
    user: "postgres",
    host: "localhost",
    database: "CareerFlow",
    password: "Aa95014##",
    port: 5432,
});

pool.connect()
    .then(() => console.log("PostgreSQL Connected"))
    .catch(err => console.error("Connection Error:", err));

module.exports = pool;

