import { Sequelize } from "sequelize";

export const sequelize = new Sequelize(
  "Final",
  "sa",
  "TuPasswordSegura123",
  {
    host: "localhost",
    dialect: "mssql",
    port: 1433,
    logging: false,

    dialectOptions: {
      options: {
        encrypt: false,
        trustServerCertificate: true
      }
    }
  }
);