import express from "express";
import { PORT } from "./config.js";
import dotenv from "dotenv";
import mongoose from "mongoose";
import { Book } from "./models/bookModel.js";
import booksRoute from "./routes/booksRoute.js";
import cors from "cors";

dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());
const database = process.env.DATABASE;

app.use("/books", booksRoute);

mongoose
  .connect(database)
  .then(() => {
    console.log("Database connected successfully");
    app.listen(PORT, () => {
      console.log(`Server is running on port ${PORT}`);
    });
  })
  .catch((err) => {
    console.log("Database connection error:", err);
  });
