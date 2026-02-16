import express, { Router } from "express";
import postgres from "postgres";
import cors from "cors";

const DB_CONNECTION = process.env.DB_CONNECTION;
if (!DB_CONNECTION) {
  console.error("No DB_CONNECTION specified");
  process.exit(1);
}
const sql = postgres(DB_CONNECTION);
const app = Router();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  return res.json({ msg: "Up and running" });
});

app.get("/smurfs", async (req, res) => {
  try {
    const data = await sql`SELECT * FROM smurfs`;
    return res.json(data);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ msg: "Server error" });
  }
});

export default app;
