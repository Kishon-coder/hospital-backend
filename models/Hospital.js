import { DataTypes } from "sequelize";
import sequelize from "../config/db.js";  // 🔹 common sequelize connection

const Hospital = sequelize.define("Hospital", {
  name: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  address: {
    type: DataTypes.STRING,
  },
  contact: {
    type: DataTypes.STRING,
  },
});

export default Hospital;
