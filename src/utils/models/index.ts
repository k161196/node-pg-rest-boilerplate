import { Sequelize, Op, QueryTypes } from "sequelize";
import sequelize from "../db";
import User from "./user";

const models = { User };

Object.keys(models).forEach((modelName) => {
  if (models[modelName].associate) {
    models[modelName].associate(models);
  }
});

const queryInterface = sequelize.getQueryInterface();
export { models, sequelize, Sequelize, Op, QueryTypes, queryInterface };
