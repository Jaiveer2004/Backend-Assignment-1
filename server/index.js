import express from "express";
import mongoose from "mongoose";
import dotenv from 'dotenv';
import cors from 'cors';
import todosRouter from './routes/todosRouter.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;
const mongoURI = process.env.MONGO_URI;

app.use(cors());
app.use(express.json());
app.use('/api', todosRouter);

app.get('/', (req, res) => {
  res.send("API is Working!");
});

const startServer = async () => {
  try {
    await mongoose.connect(mongoURI);
    console.log("Mongo DB Connected!");
    app.listen(PORT, () => {
      console.log(`Server is running at http://localhost:${PORT}`);
    });
  } catch (error) {
    console.log("Failed to connect to the DB", error);
    process.exit(1);
  }
}

startServer();
