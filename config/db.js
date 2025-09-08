import { Sequelize } from "sequelize";
import dotenv from "dotenv";

dotenv.config();

const sequelize = new Sequelize(
  process.env.DB_NAME || "hospitalDB",
  process.env.DB_USER || "root",
  process.env.DB_PASS || "",
  {
    host: process.env.DB_HOST || "127.0.0.1",
    dialect: "mysql",
    logging: console.log,  // 👈 SQL queries show pannum (debug ku)
  }
);

sequelize.authenticate()
  .then(() => console.log("✅ MySQL Connected Successfully"))
  .catch(err => console.error("❌ DB Connection Error:", err));

export default sequelize;
