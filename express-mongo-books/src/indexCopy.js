import "dotenv/config";
import express from "express";
import cors from "cors";
import morgan from "morgan";
import mongoose from "mongoose";
import api from "./routes/api.js";

const app = express();

app.use(cors());
app.use(express.json());
app.use(morgan("dev"));

app.get("/health", (req, res) => {
    const state = mongoose.connection.readyState;
    const states = ["disconnected", "connected", "connecting", "disconnecting"];
    res.json ({
        status: "ok",
        db: states[state] ?? "unknown"
    });
});

app.use("/", api);

const { PORT = 3000, MONGODB_URI } = process.env;

if(!MONGODB_URI) {
    console.error("MONGODB_URI is missing in .env");
    process.exit(1);
}

async function start() {
    try{
        await mongoose.connect(MONGODB_URI);
        console.log("Connected to MongoDB");

        app.listen(PORT, () => {
            console.log(`Server listening on http://localhost:${PORT}`);
        });
    } catch (err) {
        console.error("Failed to connect to MangoDB:", err.message);
        process.exit(1);
    }
}

start();