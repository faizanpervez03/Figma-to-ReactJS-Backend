import express from "express";
import cors from "cors";
import { UPLOADS_DIR, ensureDataFiles } from "./utils/data.js";
import productsRouter from "./routes/products.js";
import ordersRouter from "./routes/orders.js";
import { connectDB } from "./db/connect.js";

const app = express();
app.use(express.json());
app.use(cors());

// serve uploaded files
app.use("/uploads", express.static(UPLOADS_DIR));

// mount API routers
app.use("/api/products", productsRouter);
app.use("/api/orders", ordersRouter);

app.get("/", (req, res) => res.send("backend running"));

const port = process.env.PORT || 3000;

(async () => {
  try {
    await connectDB();
    await ensureDataFiles();
    app.listen(port, () => {
      console.log(`server listening on ${port}`);
    });
  } catch (err) {
    console.error("Failed to connect to DB or initialize data files:", err);
    console.warn("Starting server in degraded mode (no DB). Some features may not work.");
    try {
      await ensureDataFiles();
    } catch (e) {
      console.error("Failed to ensure data files:", e);
    }
    app.listen(port, () => {
      console.log(`server listening on ${port} (degraded)`);
    });
  }
})();
