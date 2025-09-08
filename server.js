import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import { Sequelize } from "sequelize"; 
import hospitalRoutes from "./routes/hospitalRoutes.js";
import doctorRoutes from "./routes/doctorRoutes.js";
import patientRoutes from "./routes/patientRoutes.js";

// Swagger
import swaggerUi from "swagger-ui-express";
import fs from "fs";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

// ✅ SQL DB Connection (MySQL Example)
const sequelize = new Sequelize(
  process.env.DB_NAME || "hospitalDataBase",
  process.env.DB_USER || "root",
  process.env.DB_PASS || "",
  {
    host: process.env.DB_HOST || "localhost",
    dialect: "mysql",
  }
);

sequelize.authenticate()
  .then(() => console.log("✅ SQL Database Connected"))
  .catch(err => console.error("❌ DB Connection Error:", err));

// ✅ Import Models
import Hospital from "./models/Hospital.js";
import Doctor from "./models/Doctor.js";
import Patient from "./models/Patient.js";

// ✅ Define Associations
Hospital.hasMany(Doctor, { foreignKey: "hospitalId" });
Doctor.belongsTo(Hospital, { foreignKey: "hospitalId" });

Doctor.hasMany(Patient, { foreignKey: "doctorId" });
Patient.belongsTo(Doctor, { foreignKey: "doctorId" });

// ✅ Sync tables
sequelize.sync({ alter: true }).then(() => {
  console.log("✅ All models synced with SQL database");
});


// ✅ Swagger setup using JSON file
const swaggerDocument = JSON.parse(fs.readFileSync("./swagger.json", "utf-8"));
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerDocument));

// Routes
app.use("/api/hospitals", hospitalRoutes);
app.use("/api/doctors", doctorRoutes);
app.use("/api/patients", patientRoutes);

// Default route
app.get("/", (req, res) => {
  res.send("✅ Hospital Backend Running with SQL + Swagger");
});

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
