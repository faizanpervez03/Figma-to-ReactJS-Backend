import { readJson, writeJson, ORDERS_FILE } from "../utils/data.js";

export async function listOrders(req, res) {
  const orders = await readJson(ORDERS_FILE);
  res.json(orders);
}

export async function getOrder(req, res) {
  const id = req.params.id;
  const orders = await readJson(ORDERS_FILE);
  const order = orders.find((o) => o.id === id);
  if (!order) return res.status(404).json({ message: "Order not found" });
  res.json(order);
}

export async function createOrder(req, res) {
  const payload = req.body;
  const orders = await readJson(ORDERS_FILE);
  const id = Date.now().toString();
  const now = new Date().toISOString();
  const order = {
    id,
    items: payload.items || [],
    shippingAddress: payload.shippingAddress || {},
    shippingPrice: Number(payload.shippingPrice || 0),
    totalPrice: Number(payload.totalPrice || 0),
    status: payload.status || "pending",
    createdAt: now,
    note: payload.note || "",
    customerEmail: payload.customerEmail || (payload.shippingAddress && payload.shippingAddress.email) || "",
  };
  orders.push(order);
  await writeJson(ORDERS_FILE, orders);
  res.status(201).json(order);
}

export async function updateOrder(req, res) {
  const id = req.params.id;
  const payload = req.body;
  const orders = await readJson(ORDERS_FILE);
  const idx = orders.findIndex((o) => o.id === id);
  if (idx === -1) return res.status(404).json({ message: "Order not found" });
  const existing = orders[idx];
  const updated = { ...existing, ...payload };
  orders[idx] = updated;
  await writeJson(ORDERS_FILE, orders);
  res.json(updated);
}

export async function deleteOrder(req, res) {
  const id = req.params.id;
  const orders = await readJson(ORDERS_FILE);
  const idx = orders.findIndex((o) => o.id === id);
  if (idx === -1) return res.status(404).json({ message: "Order not found" });
  const [removed] = orders.splice(idx, 1);
  await writeJson(ORDERS_FILE, orders);
  res.json({ message: "Deleted", order: removed });
}

export async function updateOrderStatus(req, res) {
  const id = req.params.id;
  const { status } = req.body;
  const orders = await readJson(ORDERS_FILE);
  const idx = orders.findIndex((o) => o.id === id);
  if (idx === -1) return res.status(404).json({ message: "Order not found" });
  orders[idx].status = status;
  await writeJson(ORDERS_FILE, orders);
  res.json(orders[idx]);
}
