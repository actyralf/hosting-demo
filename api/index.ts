import express from "express";
import app from "./app";

const PORT = process.env.PORT;

if (!PORT) {
  console.error("No PORT specified");
  process.exit(1);
}

const api = express();
api.use("/", app);

api.listen(Number(PORT), "0.0.0.0", () => {
  console.log(`API running on ${PORT}`);
});
