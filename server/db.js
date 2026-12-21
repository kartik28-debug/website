import { DatabaseSync } from 'node:sqlite'
import crypto from 'node:crypto'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const DATA_DIR = path.join(__dirname, 'data')
fs.mkdirSync(DATA_DIR, { recursive: true })

const DB_PATH = path.join(DATA_DIR, 'nkspices.db')
export const db = new DatabaseSync(DB_PATH)

db.exec('PRAGMA journal_mode = WAL;')
db.exec('PRAGMA foreign_keys = ON;')

export function hashPassword(password, salt = crypto.randomBytes(16).toString('hex')) {
  const derived = crypto.scryptSync(String(password), salt, 64).toString('hex')
  return `${salt}:${derived}`
}

export function verifyPassword(password, storedHash) {
  const [salt, key] = String(storedHash).split(':')
  if (!salt || !key) return false
  const derived = crypto.scryptSync(String(password), salt, 64)
  const storedBuf = Buffer.from(key, 'hex')
  if (derived.length !== storedBuf.length) return false
  return crypto.timingSafeEqual(derived, storedBuf)
}

export function initDatabase() {
  db.exec(`
    CREATE TABLE IF NOT EXISTS products (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      slug TEXT UNIQUE NOT NULL,
      name TEXT NOT NULL,
      category TEXT NOT NULL,
      description TEXT NOT NULL,
      culinary_note TEXT NOT NULL DEFAULT '',
      image_url TEXT NOT NULL,
      accent_color TEXT NOT NULL DEFAULT '#D4AF37',
      featured INTEGER NOT NULL DEFAULT 0,
      sort_order INTEGER NOT NULL DEFAULT 0,
      is_active INTEGER NOT NULL DEFAULT 1,
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS product_variants (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      product_id INTEGER NOT NULL REFERENCES products(id) ON DELETE CASCADE,
      weight_label TEXT NOT NULL,
      weight_grams INTEGER NOT NULL DEFAULT 100,
      price_inr INTEGER NOT NULL,
      sku TEXT UNIQUE,
      in_stock INTEGER NOT NULL DEFAULT 1,
      is_default INTEGER NOT NULL DEFAULT 0,
      created_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS customers (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      phone TEXT NOT NULL,
      email TEXT NOT NULL,
      address TEXT NOT NULL,
      created_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS orders (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      order_code TEXT UNIQUE NOT NULL,
      customer_id INTEGER REFERENCES customers(id) ON DELETE SET NULL,
      customer_name TEXT NOT NULL,
      customer_phone TEXT NOT NULL,
      customer_email TEXT NOT NULL,
      delivery_address TEXT NOT NULL,
      notes TEXT NOT NULL DEFAULT '',
      total_inr INTEGER NOT NULL,
      payment_status TEXT NOT NULL DEFAULT 'pending_integration',
      order_status TEXT NOT NULL DEFAULT 'Pending',
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS order_items (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      order_id INTEGER NOT NULL REFERENCES orders(id) ON DELETE CASCADE,
      product_id INTEGER REFERENCES products(id) ON DELETE SET NULL,
      variant_id INTEGER REFERENCES product_variants(id) ON DELETE SET NULL,
      product_name TEXT NOT NULL,
      weight_label TEXT NOT NULL,
      unit_price_inr INTEGER NOT NULL,
      quantity INTEGER NOT NULL,
      line_total_inr INTEGER NOT NULL
    );

    CREATE TABLE IF NOT EXISTS partner_enquiries (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      business_name TEXT NOT NULL,
      contact_person TEXT NOT NULL,
      phone TEXT NOT NULL,
      email TEXT NOT NULL,
      city_state TEXT NOT NULL,
      message TEXT NOT NULL,
      status TEXT NOT NULL DEFAULT 'New',
      created_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS admins (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      email TEXT UNIQUE NOT NULL,
      name TEXT NOT NULL,
      password_hash TEXT NOT NULL,
      created_at TEXT NOT NULL
    );
  `)

  seedInitialProducts()
  seedAdminUser()
}

function seedInitialProducts() {
  const countRow = db.prepare('SELECT COUNT(*) AS count FROM products').get()
  if (countRow.count > 0) return

  const now = new Date().toISOString()

  const initialProducts = [
    {
      slug: 'sambhar-masala',
      name: 'Sambhar Masala',
      category: 'Traditional Blends',
      description:
        'A traditional South Indian spice blend for rich, aromatic sambhar. Adds authentic flavour to lentils and vegetables.',
      culinary_note: 'Crafted for traditional South Indian sambhar, lentils, and vegetable preparations.',
      image_url: '/images/products/sambhar-masala.png',
      accent_color: '#B8281E',
      featured: 1,
      sort_order: 1,
      price_inr: 75,
      weight_label: '100g',
      weight_grams: 100,
    },
    {
      slug: 'biryani-mixed-masala-powder',
      name: 'Biryani Mixed Masala Powder',
      category: 'Traditional Blends',
      description:
        'A fragrant blend crafted to bring depth, warmth and rich traditional flavour to biryani.',
      culinary_note: 'Ideal for aromatic, layered traditional biryani preparations.',
      image_url: '/images/products/biryani-mixed-masala-powder.png',
      accent_color: '#9C1458',
      featured: 1,
      sort_order: 2,
      price_inr: 85,
      weight_label: '100g',
      weight_grams: 100,
    },
    {
      slug: 'peri-peri-masala',
      name: 'Peri Peri Masala',
      category: 'Continental & Snack Blends',
      description:
        'A bold, spicy and tangy seasoning for fries, snacks, grilled dishes and marinades.',
      culinary_note: 'Suited for fries, snacks, grilled dishes, and savoury marinades.',
      image_url: '/images/products/peri-peri-masala.png',
      accent_color: '#B9201B',
      featured: 0,
      sort_order: 3,
      price_inr: 70,
      weight_label: '100g',
      weight_grams: 100,
    },
    {
      slug: 'chowmein-masala',
      name: 'Chowmein Masala',
      category: 'Continental & Snack Blends',
      description:
        'A flavorful spice blend that brings restaurant-style taste to your chowmein and stir-fried noodles.',
      culinary_note: 'Designed for chowmein and crisp stir-fried noodle dishes.',
      image_url: '/images/products/chowmein-masala.png',
      accent_color: '#C72B1C',
      featured: 0,
      sort_order: 4,
      price_inr: 65,
      weight_label: '100g',
      weight_grams: 100,
    },
    {
      slug: 'pasta-masala',
      name: 'Pasta Masala',
      category: 'Continental & Snack Blends',
      description:
        'A rich and aromatic blend that gives a delicious, Italian-style taste to pasta, macaroni and sauces.',
      culinary_note: 'Pairs naturally with pasta, macaroni, and rich tomato or cream sauces.',
      image_url: '/images/products/pasta-masala.png',
      accent_color: '#A61C24',
      featured: 0,
      sort_order: 5,
      price_inr: 70,
      weight_label: '100g',
      weight_grams: 100,
    },
    {
      slug: 'haldi-powder',
      name: 'Haldi Powder',
      category: 'Pure Ground Spices',
      description:
        'Pure and naturally rich turmeric powder that adds colour, aroma and health benefits to your everyday cooking.',
      culinary_note: 'Essential everyday turmeric for vibrant colour and warm earthy aroma.',
      image_url: '/images/products/haldi-powder.png',
      accent_color: '#C88412',
      featured: 1,
      sort_order: 6,
      price_inr: 55,
      weight_label: '100g',
      weight_grams: 100,
    },
    {
      slug: 'mirch-powder',
      name: 'Mirch Powder',
      category: 'Pure Ground Spices',
      description:
        'Finely ground, high-quality red chillies that add a bold spice and rich colour to your dishes.',
      culinary_note: 'Finely ground red chillies for bold heat and rich natural colour.',
      image_url: '/images/products/mirch-powder.png',
      accent_color: '#B51A1A',
      featured: 0,
      sort_order: 7,
      price_inr: 60,
      weight_label: '100g',
      weight_grams: 100,
    },
    {
      slug: 'chicken-masala',
      name: 'Chicken Masala',
      category: 'Traditional Blends',
      description:
        'A perfectly balanced blend of aromatic spices that gives rich, authentic flavour to chicken dishes.',
      culinary_note: 'Balanced spice blend tailored for rich, aromatic chicken curries and roasts.',
      image_url: '/images/products/chicken-masala.png',
      accent_color: '#9F241D',
      featured: 1,
      sort_order: 8,
      price_inr: 95,
      weight_label: '100g',
      weight_grams: 100,
    },
    {
      slug: 'meat-masala',
      name: 'Meat Masala',
      category: 'Traditional Blends',
      description:
        'A robust and aromatic spice blend, specially crafted to enhance the taste of mutton and other meat dishes.',
      culinary_note: 'Robust blend crafted specifically for slow-cooked mutton and meat dishes.',
      image_url: '/images/products/meat-masala.png',
      accent_color: '#7D1720',
      featured: 0,
      sort_order: 9,
      price_inr: 105,
      weight_label: '100g',
      weight_grams: 100,
    },
    {
      slug: 'dhania-powder',
      name: 'Dhania Powder',
      category: 'Pure Ground Spices',
      description:
        'Pure and finely ground coriander seeds with a natural, refreshing aroma and mild, earthy flavour.',
      culinary_note: 'Finely ground coriander seeds offering mild earthiness and refreshing aroma.',
      image_url: '/images/products/dhania-powder.png',
      accent_color: '#1E6B3A',
      featured: 0,
      sort_order: 10,
      price_inr: 50,
      weight_label: '100g',
      weight_grams: 100,
    },
    {
      slug: 'garam-masala',
      name: 'Garam Masala',
      category: 'Traditional Blends',
      description:
        'A classic blend of premium spices that adds deep, rich aroma and a warm, authentic flavour to any dish.',
      culinary_note: 'Classic finishing spice blend adding warmth and depth across everyday dishes.',
      image_url: '/images/products/garam-masala.png',
      accent_color: '#6C1938',
      featured: 1,
      sort_order: 11,
      price_inr: 90,
      weight_label: '100g',
      weight_grams: 100,
    },
    {
      slug: 'chaat-masala',
      name: 'Chaat Masala',
      category: 'Continental & Snack Blends',
      description:
        'A tangy and chatpata spice blend that adds a burst of flavour to fruits, salads, chaat and snacks.',
      culinary_note: 'Tangy finishing sprinkle for fresh fruits, salads, chaat, and savoury snacks.',
      image_url: '/images/products/chaat-masala.png',
      accent_color: '#B81C32',
      featured: 1,
      sort_order: 12,
      price_inr: 60,
      weight_label: '100g',
      weight_grams: 100,
    },
  ]

  const insertProd = db.prepare(`
    INSERT INTO products (
      slug, name, category, description, culinary_note,
      image_url, accent_color, featured, sort_order, is_active, created_at, updated_at
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, 1, ?, ?)
  `)

  const insertVariant = db.prepare(`
    INSERT INTO product_variants (
      product_id, weight_label, weight_grams, price_inr, sku, in_stock, is_default, created_at
    ) VALUES (?, ?, ?, ?, ?, 1, 1, ?)
  `)

  db.exec('BEGIN')
  try {
    for (const item of initialProducts) {
      const res = insertProd.run(
        item.slug,
        item.name,
        item.category,
        item.description,
        item.culinary_note,
        item.image_url,
        item.accent_color,
        item.featured,
        item.sort_order,
        now,
        now
      )
      const sku = `NK-${item.slug.toUpperCase().replace(/[^A-Z0-9]+/g, '-').slice(0, 14)}-${item.weight_grams}G`
      insertVariant.run(res.lastInsertRowid, item.weight_label, item.weight_grams, item.price_inr, sku, now)
    }
    db.exec('COMMIT')
  } catch (err) {
    db.exec('ROLLBACK')
    throw err
  }
}

function seedAdminUser() {
  const email = (process.env.ADMIN_EMAIL || '').trim().toLowerCase()
  const password = process.env.ADMIN_PASSWORD || ''
  const name = (process.env.ADMIN_NAME || 'NK Spices Admin').trim()

  if (!email || !password) {
    console.warn('[NK Spices] ADMIN_EMAIL or ADMIN_PASSWORD missing in environment; skipping admin bootstrap.')
    return
  }

  const existing = db.prepare('SELECT id FROM admins WHERE email = ?').get(email)
  if (!existing) {
    const now = new Date().toISOString()
    db.prepare('INSERT INTO admins (email, name, password_hash, created_at) VALUES (?, ?, ?, ?)').run(
      email,
      name,
      hashPassword(password),
      now
    )
  }
}
