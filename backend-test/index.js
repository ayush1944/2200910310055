import dotenv from "dotenv";
dotenv.config();

import express from "express";
import cors from "cors";
import connectDB from "./src/config/db.js";
import urlRoutes from "./src/routes/urlRoutes.js";

// import { authRoutes } from "./src/routes/auth.route.js";
// import cookieParser from "cookie-parser";
// import { userRoutes } from "./src/routes/user.route.js";
import { setToken, expressMiddleware, log } from "../logging-middleware/index.js";

const app = express();

connectDB();


setToken(process.env.ACCESS_TOKEN);


app.use(expressMiddleware());


app.use(cors({ origin: "*", credentials: true }));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
// app.use(cookieParser());


app.use("/api/url", urlRoutes);
// app.use("/", authRoutes());
// app.use("/", userRoutes());


const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  log("backend", "info", "service", `Server running on port ${PORT}`);
  console.log(`Server is running on port ${PORT}`);
});
