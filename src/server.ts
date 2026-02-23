import express, { json } from "express";
import dotenv from "dotenv";
import { initDatabase } from "./config/database";
import { registerRoutes } from "./routes";
import { errorHandler } from "./middlewares/errorHandler";

dotenv.config();

const app = express();

app.use(json());

registerRoutes(app);

app.use(errorHandler);

const port = Number(process.env.PORT) || 3000;

async function startServer() {
  await initDatabase();

  app.listen(port, () => {
    console.log(`API server is running on http://localhost:${port}`);
  });
}

startServer().catch((error) => {
  console.error("Failed to start server", error);
  process.exit(1);
});

