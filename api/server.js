require("dotenv").config();
const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const { connectDB } = require("./config/db");
const cookieParser = require("cookie-parser");

const authRoutes = require("./routes/authRoutes");

const corsOptions = {
  origin: process.env.FRONTEND_URL_LOCAL || process.env.FRONTEND_URL_PRODUCTION,
  credentials: true,
  methods: "GET,POST,PUT,DELETE,OPTIONS,HEAD,PATCH",
  allowedHeaders: [
    "Content-Type",
    "Authorization",
    "Access-Control-Allow-Credentials",
    "Access-Control-Allow-Origin",
  ],
};
const app = express();
app.use(cors(corsOptions));
app.use(cookieParser());
const PORT = process.env.PORT || 5000;

app.use(express.json());

app.use("/auth", authRoutes);

connectDB()
  .then(() => {
    app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
  })
  .catch((err) => console.log(err));
