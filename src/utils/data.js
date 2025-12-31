import path from "path";
import { fileURLToPath } from "url";
import fs from "fs/promises";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const DATA_DIR = path.join(__dirname, "data");
const UPLOADS_DIR = path.join(__dirname, "uploads");
const PRODUCTS_FILE = path.join(DATA_DIR, "products.json");
const ORDERS_FILE = path.join(DATA_DIR, "orders.json");

async function ensureDataFiles() {
  try {
    await fs.mkdir(DATA_DIR, { recursive: true });
    try { await fs.access(PRODUCTS_FILE); } catch { await fs.writeFile(PRODUCTS_FILE, JSON.stringify([])); }
    try { await fs.access(ORDERS_FILE); } catch { await fs.writeFile(ORDERS_FILE, JSON.stringify([])); }
    try { await fs.mkdir(UPLOADS_DIR, { recursive: true }); } catch {}
  } catch (err) {
    console.error("Failed to ensure data files:", err);
  }
}

function readJson(file) {
  return fs.readFile(file, "utf8").then((s) => JSON.parse(s));
}

function writeJson(file, data) {
  return fs.writeFile(file, JSON.stringify(data, null, 2));
}

export { DATA_DIR, UPLOADS_DIR, PRODUCTS_FILE, ORDERS_FILE, ensureDataFiles, readJson, writeJson };
