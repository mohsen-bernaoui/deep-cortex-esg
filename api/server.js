require("dotenv").config();
const express = require("express");
const cors = require("cors");
const { connectDB } = require("./config/db");
const cookieParser = require("cookie-parser");
const app = express();

const authRoutes = require("./routes/authRoutes");

const corsOptions = {
  origin: process.env.FRONTEND_URL_LOCAL,
  credentials: true,
  methods: "GET,POST,PUT,DELETE,OPTIONS,HEAD,PATCH",
  allowedHeaders: [
    "Content-Type",
    "Authorization",
    "Access-Control-Allow-Credentials",
    "Access-Control-Allow-Origin",
  ],
};
app.use(cors(corsOptions));
app.use(cookieParser());
const PORT = process.env.PORT;

app.use(express.json());

app.use("/auth", authRoutes);

connectDB()
  .then(() => {
    app.listen(PORT, () => console.log(`Server running`));
  })
  .catch((err) => console.log(err));
