import express from "express";
import serverless from "serverless-http";
import app from "../../app";

const api = express();

api.use("/api", app);

export const handler = serverless(api);
