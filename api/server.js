require("dotenv").config();
const express = require("express");
const cors = require("cors");
const { connectDB } = require("./config/db");
const cookieParser = require("cookie-parser");
const bodyParser = require("body-parser");
const app = express();

const AuthRoutes = require("./routes/authRoutes");
const UserRoutes = require("./routes/UserRoutes");
const CompanyRoutes = require("./routes/CompanyRoutes");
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
app.use(bodyParser.json());
app.use(express.json());

const PORT = process.env.PORT;

app.use("/auth", AuthRoutes);
app.use("/user", UserRoutes);
app.use("/company", CompanyRoutes);
connectDB()
  .then(() => {
    app.listen(PORT, () => console.log(`Server running`));
  })
  .catch((err) => console.log(err));
