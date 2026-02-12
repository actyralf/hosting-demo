import express from "express";
import cors from "cors";
import postgres from "postgres";

const PORT = process.env.PORT;
const DB_CONNECTION = process.env.DB_CONNECTION;

if (!PORT) {
  console.error("No PORT specified");
  process.exit(1);
}
if (!DB_CONNECTION) {
  console.error("No DB_CONNECTION specified");
  process.exit(1);
}

const sql = postgres(DB_CONNECTION);

const app = express();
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

app.listen(PORT, () => {
  console.log(`API running on ${PORT}`);
});
