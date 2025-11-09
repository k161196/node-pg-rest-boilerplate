import { Sequelize } from "sequelize";

const { POSTGRES_DATABASE, POSTGRES_USER, POSTGRES_PASSWORD, POSTGRES_HOST } =
  process.env;

if (!POSTGRES_DATABASE || !POSTGRES_USER) {
  throw new Error("postgress not configured");
}

const sequelize = new Sequelize(
  POSTGRES_DATABASE,
  POSTGRES_USER,
  POSTGRES_PASSWORD,
  {
    host: POSTGRES_HOST,
    dialect: "postgres", // or 'mysql' | 'mssql' | 'mariadb' | 'sqlite'
    pool: {
      max: 5, // default
      min: 0, // default
      acquire: 60000, // default ms to wait for a connection
      idle: 10000, // default ms before releasing idle conn
    },
  },
);

export default sequelize
