const { Client } = require("pg");

const client = new Client({
  host: "localhost",
  port: 5433,
  user: "luisfernando",
  password: "root",
  database: "finance_flow",
});

client.connect();

exports.query = async (query) => {
  const { rows } = await client.query(query);

  return rows;
};
