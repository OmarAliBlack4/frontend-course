// Practice API that behaves like a small ASP.NET Web API. Run: node server.js
const http = require('node:http');
const crypto = require('node:crypto');

const PORT = Number(process.env.PORT) || 5000;

let products = [
  { id: 1, name: 'Rice', unitPrice: 45, unitsInStock: 8, categoryName: 'Food' },
  { id: 2, name: 'Milk', unitPrice: 35, unitsInStock: 3, categoryName: 'Drinks' },
  { id: 3, name: 'Juice', unitPrice: 30, unitsInStock: 5, categoryName: 'Drinks' },
  { id: 4, name: 'Pasta', unitPrice: 18, unitsInStock: 2, categoryName: 'Food' },
];
let salesTotal = 0;

// practice accounts only
const users = [
  { email: 'admin@shop.test', password: 'Admin123!', name: 'Admin', role: 'admin' },
  { email: 'cashier@shop.test', password: 'Cashier123!', name: 'Cashier', role: 'cashier' },
];
const tokens = new Map();

function send(res, status, body) {
  res.writeHead(status, {
    'Content-Type': 'application/json',
    'Access-Control-Allow-Origin': 'http://localhost:4200',
    'Access-Control-Allow-Headers': 'Content-Type, Authorization',
    'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
  });
  res.end(body === undefined ? '' : JSON.stringify(body));
}

// the same shape ASP.NET uses for errors (ProblemDetails)
function problem(res, status, title) {
  send(res, status, { status, title });
}

function readBody(req) {
  return new Promise((resolve) => {
    let text = '';
    req.on('data', (chunk) => (text += chunk));
    req.on('end', () => {
      try {
        resolve(JSON.parse(text || '{}'));
      } catch {
        resolve(null);
      }
    });
  });
}

function isValid(body) {
  return (
    typeof body?.name === 'string' && body.name.trim().length >= 2 &&
    typeof body.unitPrice === 'number' && body.unitPrice >= 1 &&
    Number.isInteger(body.unitsInStock) && body.unitsInStock >= 0 &&
    typeof body.categoryName === 'string' && body.categoryName !== ''
  );
}

function toProduct(id, body) {
  const { name, unitPrice, unitsInStock, categoryName } = body;
  return { id, name: name.trim(), unitPrice, unitsInStock, categoryName };
}

http
  .createServer(async (req, res) => {
    const path = req.url.split('?')[0];
    const match = path.match(/^\/api\/products\/(\d+)$/);
    const id = match ? Number(match[1]) : null;

    if (req.method === 'OPTIONS') return send(res, 204);

    if (req.method === 'POST' && path === '/api/auth/login') {
      const body = await readBody(req);
      const user = users.find((u) => u.email === body?.email && u.password === body?.password);
      if (!user) return problem(res, 401, 'Wrong email or password');
      const token = crypto.randomUUID();
      tokens.set(token, user);
      return send(res, 200, { token, name: user.name, role: user.role });
    }

    const header = req.headers.authorization || '';
    const user = header.startsWith('Bearer ') ? tokens.get(header.slice(7)) : undefined;
    if (!user) return problem(res, 401, 'Please log in');
    const changesProducts = req.method !== 'GET' && path.startsWith('/api/products');
    if (changesProducts && user.role !== 'admin') return problem(res, 403, 'Only admins can change products');

    if (req.method === 'GET' && path === '/api/products') return send(res, 200, products);
    if (req.method === 'GET' && path === '/api/sales/total') return send(res, 200, { total: salesTotal });

    if (req.method === 'POST' && path === '/api/products') {
      const body = await readBody(req);
      if (!isValid(body)) return problem(res, 400, 'Invalid product');
      const product = toProduct(Math.max(0, ...products.map((p) => p.id)) + 1, body);
      products.push(product);
      return send(res, 201, product);
    }

    if (req.method === 'POST' && path === '/api/sales') {
      const body = await readBody(req);
      const product = products.find((p) => p.id === body?.productId);
      if (!product) return problem(res, 404, 'Product not found');
      if (product.unitsInStock === 0) return problem(res, 400, 'Product is out of stock');
      product.unitsInStock--;
      salesTotal += product.unitPrice;
      return send(res, 201, { product, total: salesTotal });
    }

    const index = products.findIndex((p) => p.id === id);
    if (id !== null && index === -1) return problem(res, 404, 'Product not found');

    if (id !== null && req.method === 'GET') return send(res, 200, products[index]);

    if (id !== null && req.method === 'PUT') {
      const body = await readBody(req);
      if (!isValid(body)) return problem(res, 400, 'Invalid product');
      products[index] = toProduct(id, body);
      return send(res, 200, products[index]);
    }

    if (id !== null && req.method === 'DELETE') {
      products.splice(index, 1);
      return send(res, 204);
    }

    problem(res, 404, 'Not found');
  })
  .listen(PORT, () => console.log('API running on http://localhost:' + PORT));
