import "dotenv";
import express from "express";
import { createServer } from "http";

import { models, sequelize } from "./utils/models";

const app = express();
const server = createServer(app);

const { NODE_ENV, PORT = 3000 } = process.env;

console.log("envirement", NODE_ENV);

app.use(express.json());
app.use(express.static("public"));

app.get("/users", async (req, res) => {
  const users = await models.User.findAll({});
  res.status(200).json(users);
});
app.get("/heavy", async (req, res) => {
  const conn: any = await sequelize.connectionManager.getConnection({
    type: "write",
  });
  const killer: any = await sequelize.connectionManager.getConnection({
    type: "write",
  });

  const data = await conn.query("SELECT pg_backend_pid()");
  const pid = data?.rows?.[0]?.pg_backend_pid
  console.log("data",pid)
  req.on("close", async () => {
    console.log("close")
    await killer.query("SELECT pg_terminate_backend($1);", [pid]);
    await sequelize.connectionManager.releaseConnection(conn);
    await sequelize.connectionManager.releaseConnection(killer);
  });

  await conn.query("SELECT pg_sleep(100)");
  await sequelize.connectionManager.releaseConnection(conn);
  await sequelize.connectionManager.releaseConnection(killer);

  res.status(200).json({
    status: "success",
  });
});

app.get("/", (req, res) => {
  res.send("<h1>Hello world</h1>");
});

(async () => {
  try {
    await sequelize.authenticate();
    console.log("Connection has been established successfully.");
  } catch (error) {
    console.error("Unable to connect to the database:", error);
  }
})();

server.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
