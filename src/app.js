import express from "express";
import authRoutes from "./routes/authRoutes.js";

//untuk inisialisasi express app
const app = express();
app.use(express.json()); // parsing body JSON

app.use("/api/auth", authRoutes); // pasang route auth

export default app;
