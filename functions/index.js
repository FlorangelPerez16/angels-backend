const functions = require("firebase-functions");
const express = require("express");
const cors = require("cors");
require("dotenv").config();

const authRoutes = require("./routes/auth");
const serviceRoutes = require("./routes/servicios");

const app = express();

app.use(cors({ origin: true }));
app.use(express.json());

// Rutas
app.use("/auth", authRoutes);
app.use("/servicios", serviceRoutes);

// Exportar como función HTTP de Firebase
exports.api = functions.https.onRequest(app);
