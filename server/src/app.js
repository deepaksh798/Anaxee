import express from "express";
import cors from "cors";
import recordsRoute from "./routes/records.route.js";
import authRoutes from "./routes/authRoute.js";

const app = express();
app.use(cors());

console.log("App initialized");

app.use(express.json());

app.use("/api/records", recordsRoute);
app.use("/api/auth", authRoutes);

export default app;
