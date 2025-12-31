import { readJson, writeJson, PRODUCTS_FILE } from "../utils/data.js";
import mongoose from "mongoose";
import Product from "../models/product.js";

function isDbConnected() {
  return mongoose && mongoose.connection && mongoose.connection.readyState === 1;
}

export async function listProducts(req, res) {
  if (isDbConnected()) {
    const docs = await Product.find().sort({ createdAt: -1 }).lean();
    const mapped = docs.map(d => ({ ...d, id: d._id ? String(d._id) : d.id }));
    return res.json(mapped);
  }
  const products = await readJson(PRODUCTS_FILE);
  res.json(products);
}

export async function createProduct(req, res) {
  const { name, price, description, category, countInStock } = req.body;
  const image = req.file ? `/uploads/${req.file.filename}` : null;

  if (isDbConnected()) {
    const doc = new Product({ name, price: Number(price || 0), description: description || "", category: category || "", countInStock: Number(countInStock || 0), image });
    await doc.save();
    const out = doc.toObject ? doc.toObject() : doc;
    out.id = String(out._id || out.id);
    return res.status(201).json(out);
  }

  const products = await readJson(PRODUCTS_FILE);
  const id = Date.now().toString();
  const product = { id, name, price: Number(price || 0), description: description || "", category: category || "", countInStock: Number(countInStock || 0), image };
  products.push(product);
  await writeJson(PRODUCTS_FILE, products);
  res.status(201).json(product);
}

export async function updateProduct(req, res) {
  const id = req.params.id;
  if (isDbConnected()) {
    const doc = await Product.findById(id);
    if (!doc) return res.status(404).json({ message: "Product not found" });
    const { name, price, description, category, countInStock } = req.body;
    if (name !== undefined) doc.name = name;
    if (price !== undefined) doc.price = Number(price);
    if (description !== undefined) doc.description = description;
    if (category !== undefined) doc.category = category;
    if (countInStock !== undefined) doc.countInStock = Number(countInStock);
    if (req.file) doc.image = `/uploads/${req.file.filename}`;
    await doc.save();
    const out = doc.toObject ? doc.toObject() : doc;
    out.id = String(out._id || out.id);
    return res.json(out);
  }

  const products = await readJson(PRODUCTS_FILE);
  const idx = products.findIndex((p) => p.id === id);
  if (idx === -1) return res.status(404).json({ message: "Product not found" });
  const { name, price, description, category, countInStock } = req.body;
  if (name !== undefined) products[idx].name = name;
  if (price !== undefined) products[idx].price = Number(price);
  if (description !== undefined) products[idx].description = description;
  if (category !== undefined) products[idx].category = category;
  if (countInStock !== undefined) products[idx].countInStock = Number(countInStock);
  if (req.file) products[idx].image = `/uploads/${req.file.filename}`;
  await writeJson(PRODUCTS_FILE, products);
  res.json(products[idx]);
}

export async function deleteProduct(req, res) {
  const id = req.params.id;
  if (isDbConnected()) {
    const doc = await Product.findByIdAndDelete(id);
    if (!doc) return res.status(404).json({ message: "Product not found" });
    const out = doc.toObject ? doc.toObject() : doc;
    out.id = String(out._id || out.id);
    return res.json({ message: "Deleted", product: out });
  }

  const products = await readJson(PRODUCTS_FILE);
  const idx = products.findIndex((p) => p.id === id);
  if (idx === -1) return res.status(404).json({ message: "Product not found" });
  const [removed] = products.splice(idx, 1);
  await writeJson(PRODUCTS_FILE, products);
  res.json({ message: "Deleted", product: removed });
}
