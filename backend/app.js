const express   = require("express");
const dotenv    = require("dotenv");
const cors      = require("cors");
const connectDB = require("./config/db");

dotenv.config();
connectDB();

const app = express();


app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors({
  origin:      process.env.CLIENT_URL || "http://localhost:3000",
  credentials: true,
}));




const labAuthRoutes   = require("./routes/lab/authRoutes");
app.use("/api/lab",         labAuthRoutes);


const labOrderRoutes  = require("./routes/lab/orderRoutes");
app.use("/api/lab/orders",  labOrderRoutes);


const patientRoutes   = require("./routes/patient/authRoutes");
app.use("/api/patient",     patientRoutes);


const doctorRoutes    = require("./routes/doctor/authRoutes");
app.use("/api/doctor",      doctorRoutes);


const hospitalRoutes  = require("./routes/hospital/authRoutes");
app.use("/api/hospital",    hospitalRoutes);


app.get("/api/test", (req, res) => {
  res.json({ success: true, message: "CHMS Server is running" });
});


app.use((req, res) => {
  res.status(404).json({ success: false, message: "Route not found" });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log("Server running on port " + PORT);
});