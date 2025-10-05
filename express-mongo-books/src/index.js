import "dotenv/config";
import express from "express";
import cors from "cors";
import morgan from "morgan";
import mongoose from "mongoose";

const app = express();

app.use(cors());
app.use(express.json());
app.use(morgan("dev"));

app.get("/health", (req, res) =>{
    res.json({status: "ok"})
});

const { PORT = 3000, MONGODB_URI } = process.env;

async function start() {
    try {
        await mongoose.connect(MONGODB_URI);
        console.log("Connected to MangoDB");

        app.listen(PORT, () => {
            console.log(`Server listening on http://localhost:${PORT}`);
        });
    } catch (err) {
        console.error("Error connecting to MongoDB:", err.message);
        process.exit(1);
    }
}

start();