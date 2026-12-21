import { Router } from 'express'
import multer from 'multer'
import path from 'node:path'
import crypto from 'node:crypto'
import { fileURLToPath } from 'node:url'
import { db, verifyPassword } from '../db.js'
import { requireAdmin, SESSION_COOKIE_NAME, signSessionToken } from '../middleware/auth.js'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const UPLOAD_DIR = path.join(__dirname, '..', 'uploads')

const storage = multer.diskStorage({
  destination: (_req, _file, cb) => cb(null, UPLOAD_DIR),
  filename: (_req, file, cb) => {
    const ext = path.extname(file.originalname).toLowerCase() || '.png'
    const safeExt = ['.png', '.jpg', '.jpeg', '.webp'].includes(ext) ? ext : '.png'
    cb(null, `product-${Date.now()}-${crypto.randomBytes(4).toString('hex')}${safeExt}`)
  },
})

const upload = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024 },
  fileFilter: (_req, file, cb) => {
    const allowed = ['image/png', 'image/jpeg', 'image/webp']
    if (allowed.includes(file.mimetype)) return cb(null, true)
    cb(new Error('Only PNG, JPEG, and WebP images are permitted.'))
  },
})

export const adminRouter = Router()

function slugify(value) {
  return String(value)
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
}

function getAllAdminProducts() {
  const products = db.prepare('SELECT * FROM products ORDER BY sort_order ASC, id ASC').all()
  const variants = db
    .prepare('SELECT * FROM product_variants ORDER BY is_default DESC, weight_grams ASC, id ASC')
    .all()

  const byProd = new Map()
  for (const v of variants) {
    if (!byProd.has(v.product_id)) byProd.set(v.product_id, [])
    byProd.get(v.product_id).push({
      ...v,
      in_stock: Boolean(v.in_stock),
      is_default: Boolean(v.is_default),
    })
  }

  return products.map((p) => ({
    ...p,
    featured: Boolean(p.featured),
    is_active: Boolean(p.is_active),
    variants: byProd.get(p.id) || [],
  }))
}

adminRouter.post('/login', (req, res) => {
  const { email, password } = req.body || {}
  if (!email?.trim() || !password) {
    return res.status(400).json({ error: 'Email and password are required.' })
  }

  const admin = db.prepare('SELECT * FROM admins WHERE email = ?').get(email.trim().toLowerCase())
  if (!admin || !verifyPassword(password, admin.password_hash)) {
    return res.status(401).json({ error: 'Invalid credentials.' })
  }

  const token = signSessionToken({
    adminId: admin.id,
    email: admin.email,
    name: admin.name,
  })

  const isHttps = req.secure || req.headers['x-forwarded-proto'] === 'https'
  res.cookie(SESSION_COOKIE_NAME, token, {
    httpOnly: true,
    sameSite: 'lax',
    secure: isHttps,
    maxAge: 1000 * 60 * 60 * 12,
    path: '/',
  })

  res.json({
    admin: {
      id: admin.id,
      email: admin.email,
      name: admin.name,
    },
  })
})

adminRouter.post('/logout', (_req, res) => {
  res.clearCookie(SESSION_COOKIE_NAME, { path: '/' })
  res.json({ ok: true })
})

adminRouter.get('/me', requireAdmin, (req, res) => {
  res.json({
    admin: {
      id: req.admin.adminId,
      email: req.admin.email,
      name: req.admin.name,
    },
  })
})

// All routes below require authenticated admin session
adminRouter.use(requireAdmin)

adminRouter.post('/upload', (req, res) => {
  upload.single('image')(req, res, (err) => {
    if (err) {
      return res.status(400).json({ error: err.message || 'Image upload failed' })
    }
    if (!req.file) {
      return res.status(400).json({ error: 'No image file provided' })
    }
    res.status(201).json({ imageUrl: `/uploads/${req.file.filename}` })
  })
})

adminRouter.get('/products', (_req, res) => {
  res.json({ products: getAllAdminProducts() })
})

adminRouter.post('/products', (req, res) => {
  const { name, category, description, culinaryNote, imageUrl, accentColor, featured, initialWeight, initialWeightGrams, initialPrice } =
    req.body || {}

  if (!name?.trim() || !description?.trim()) {
    return res.status(400).json({ error: 'Product name and description are required.' })
  }

  const price = Number(initialPrice)
  if (!Number.isFinite(price) || price <= 0) {
    return res.status(400).json({ error: 'Initial variant price must be a positive number.' })
  }

  const baseSlug = slugify(name)
  if (!baseSlug) {
    return res.status(400).json({ error: 'Invalid product name.' })
  }

  let slug = baseSlug
  let suffix = 1
  while (db.prepare('SELECT id FROM products WHERE slug = ?').get(slug)) {
    suffix += 1
    slug = `${baseSlug}-${suffix}`
  }

  const now = new Date().toISOString()
  const maxSort = db.prepare('SELECT COALESCE(MAX(sort_order), 0) AS max_sort FROM products').get().max_sort
  const weightLabel = (initialWeight || '100g').trim()
  const weightGrams = Number(initialWeightGrams) || parseInt(weightLabel, 10) || 100

  db.exec('BEGIN')
  try {
    const prodRes = db
      .prepare(
        `INSERT INTO products (
          slug, name, category, description, culinary_note, image_url, accent_color,
          featured, sort_order, is_active, created_at, updated_at
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, 1, ?, ?)`
      )
      .run(
        slug,
        name.trim(),
        (category || 'Traditional Blends').trim(),
        description.trim(),
        (culinaryNote || '').trim(),
        (imageUrl || '/images/nk-logo.png').trim(),
        (accentColor || '#D4AF37').trim(),
        featured ? 1 : 0,
        maxSort + 1,
        now,
        now
      )

    const sku = `NK-${slug.toUpperCase().replace(/[^A-Z0-9]+/g, '-').slice(0, 14)}-${weightGrams}G-${Date.now().toString().slice(-4)}`
    db.prepare(
      `INSERT INTO product_variants (
        product_id, weight_label, weight_grams, price_inr, sku, in_stock, is_default, created_at
      ) VALUES (?, ?, ?, ?, ?, 1, 1, ?)`
    ).run(prodRes.lastInsertRowid, weightLabel, weightGrams, Math.round(price), sku, now)

    db.exec('COMMIT')
    const created = getAllAdminProducts().find((p) => p.id === Number(prodRes.lastInsertRowid))
    res.status(201).json({ product: created })
  } catch (err) {
    db.exec('ROLLBACK')
    res.status(500).json({ error: 'Unable to create product.' })
  }
})

adminRouter.put('/products/:id', (req, res) => {
  const productId = Number(req.params.id)
  const existing = db.prepare('SELECT * FROM products WHERE id = ?').get(productId)
  if (!existing) {
    return res.status(404).json({ error: 'Product not found.' })
  }

  const { name, category, description, culinaryNote, imageUrl, accentColor, featured, isActive } = req.body || {}
  const now = new Date().toISOString()

  db.prepare(
    `UPDATE products
     SET name = ?, category = ?, description = ?, culinary_note = ?, image_url = ?,
         accent_color = ?, featured = ?, is_active = ?, updated_at = ?
     WHERE id = ?`
  ).run(
    name?.trim() || existing.name,
    category?.trim() || existing.category,
    description?.trim() || existing.description,
    typeof culinaryNote === 'string' ? culinaryNote.trim() : existing.culinary_note,
    imageUrl?.trim() || existing.image_url,
    accentColor?.trim() || existing.accent_color,
    typeof featured === 'boolean' ? (featured ? 1 : 0) : existing.featured,
    typeof isActive === 'boolean' ? (isActive ? 1 : 0) : existing.is_active,
    now,
    productId
  )

  const updated = getAllAdminProducts().find((p) => p.id === productId)
  res.json({ product: updated })
})

adminRouter.delete('/products/:id', (req, res) => {
  const productId = Number(req.params.id)
  const info = db.prepare('DELETE FROM products WHERE id = ?').run(productId)
  if (info.changes === 0) {
    return res.status(404).json({ error: 'Product not found.' })
  }
  res.json({ ok: true })
})

adminRouter.post('/products/:id/variants', (req, res) => {
  const productId = Number(req.params.id)
  const product = db.prepare('SELECT * FROM products WHERE id = ?').get(productId)
  if (!product) {
    return res.status(404).json({ error: 'Product not found.' })
  }

  const { weightLabel, weightGrams, priceInr, inStock, isDefault } = req.body || {}
  if (!weightLabel?.trim()) {
    return res.status(400).json({ error: 'Weight label is required (e.g. 200g).' })
  }
  const price = Number(priceInr)
  if (!Number.isFinite(price) || price <= 0) {
    return res.status(400).json({ error: 'Price must be a positive number.' })
  }

  const grams = Number(weightGrams) || parseInt(weightLabel, 10) || 100
  const now = new Date().toISOString()
  const sku = `NK-${product.slug.toUpperCase().replace(/[^A-Z0-9]+/g, '-').slice(0, 12)}-${grams}G-${crypto.randomBytes(2).toString('hex').toUpperCase()}`

  db.exec('BEGIN')
  try {
    if (isDefault) {
      db.prepare('UPDATE product_variants SET is_default = 0 WHERE product_id = ?').run(productId)
    }
    const result = db
      .prepare(
        `INSERT INTO product_variants (
          product_id, weight_label, weight_grams, price_inr, sku, in_stock, is_default, created_at
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?)`
      )
      .run(
        productId,
        weightLabel.trim(),
        grams,
        Math.round(price),
        sku,
        inStock === false ? 0 : 1,
        isDefault ? 1 : 0,
        now
      )
    db.exec('COMMIT')
    const variant = db.prepare('SELECT * FROM product_variants WHERE id = ?').get(result.lastInsertRowid)
    res.status(201).json({
      variant: {
        ...variant,
        in_stock: Boolean(variant.in_stock),
        is_default: Boolean(variant.is_default),
      },
    })
  } catch (err) {
    db.exec('ROLLBACK')
    res.status(500).json({ error: 'Failed to create variant.' })
  }
})

adminRouter.put('/variants/:id', (req, res) => {
  const variantId = Number(req.params.id)
  const existing = db.prepare('SELECT * FROM product_variants WHERE id = ?').get(variantId)
  if (!existing) {
    return res.status(404).json({ error: 'Variant not found.' })
  }

  const { weightLabel, weightGrams, priceInr, inStock, isDefault } = req.body || {}
  const price = priceInr !== undefined ? Number(priceInr) : existing.price_inr
  if (!Number.isFinite(price) || price <= 0) {
    return res.status(400).json({ error: 'Price must be positive.' })
  }

  db.exec('BEGIN')
  try {
    if (isDefault === true) {
      db.prepare('UPDATE product_variants SET is_default = 0 WHERE product_id = ?').run(existing.product_id)
    }
    db.prepare(
      `UPDATE product_variants
       SET weight_label = ?, weight_grams = ?, price_inr = ?, in_stock = ?, is_default = ?
       WHERE id = ?`
    ).run(
      weightLabel?.trim() || existing.weight_label,
      weightGrams !== undefined ? Number(weightGrams) || existing.weight_grams : existing.weight_grams,
      Math.round(price),
      typeof inStock === 'boolean' ? (inStock ? 1 : 0) : existing.in_stock,
      typeof isDefault === 'boolean' ? (isDefault ? 1 : 0) : existing.is_default,
      variantId
    )
    db.exec('COMMIT')
    const updated = db.prepare('SELECT * FROM product_variants WHERE id = ?').get(variantId)
    res.json({
      variant: {
        ...updated,
        in_stock: Boolean(updated.in_stock),
        is_default: Boolean(updated.is_default),
      },
    })
  } catch {
    db.exec('ROLLBACK')
    res.status(500).json({ error: 'Failed to update variant.' })
  }
})

adminRouter.delete('/variants/:id', (req, res) => {
  const variantId = Number(req.params.id)
  const existing = db.prepare('SELECT * FROM product_variants WHERE id = ?').get(variantId)
  if (!existing) {
    return res.status(404).json({ error: 'Variant not found.' })
  }

  const siblingCount = db.prepare('SELECT COUNT(*) AS cnt FROM product_variants WHERE product_id = ?').get(existing.product_id).cnt
  if (siblingCount <= 1) {
    return res.status(400).json({ error: 'A product must retain at least one weight variant.' })
  }

  db.prepare('DELETE FROM product_variants WHERE id = ?').run(variantId)
  if (existing.is_default) {
    const firstRemaining = db.prepare('SELECT id FROM product_variants WHERE product_id = ? ORDER BY id ASC LIMIT 1').get(existing.product_id)
    if (firstRemaining) {
      db.prepare('UPDATE product_variants SET is_default = 1 WHERE id = ?').run(firstRemaining.id)
    }
  }
  res.json({ ok: true })
})

adminRouter.get('/orders', (_req, res) => {
  const orders = db.prepare('SELECT * FROM orders ORDER BY created_at DESC, id DESC').all()
  const items = db.prepare('SELECT * FROM order_items ORDER BY id ASC').all()
  const byOrder = new Map()
  for (const item of items) {
    if (!byOrder.has(item.order_id)) byOrder.set(item.order_id, [])
    byOrder.get(item.order_id).push(item)
  }

  res.json({
    orders: orders.map((o) => ({
      ...o,
      items: byOrder.get(o.id) || [],
    })),
  })
})

adminRouter.patch('/orders/:id/status', (req, res) => {
  const orderId = Number(req.params.id)
  const { orderStatus } = req.body || {}
  const allowed = ['Pending', 'Confirmed', 'Processing', 'Dispatched', 'Delivered', 'Cancelled']
  if (!allowed.includes(orderStatus)) {
    return res.status(400).json({ error: `Status must be one of: ${allowed.join(', ')}` })
  }

  const now = new Date().toISOString()
  const info = db.prepare('UPDATE orders SET order_status = ?, updated_at = ? WHERE id = ?').run(orderStatus, now, orderId)
  if (info.changes === 0) {
    return res.status(404).json({ error: 'Order not found.' })
  }

  const updated = db.prepare('SELECT * FROM orders WHERE id = ?').get(orderId)
  res.json({ order: updated })
})

adminRouter.get('/partners', (_req, res) => {
  const enquiries = db.prepare('SELECT * FROM partner_enquiries ORDER BY created_at DESC, id DESC').all()
  res.json({ enquiries })
})

adminRouter.patch('/partners/:id/status', (req, res) => {
  const id = Number(req.params.id)
  const { status } = req.body || {}
  const allowed = ['New', 'Contacted', 'Reviewed', 'Archived']
  if (!allowed.includes(status)) {
    return res.status(400).json({ error: `Status must be one of: ${allowed.join(', ')}` })
  }

  const info = db.prepare('UPDATE partner_enquiries SET status = ? WHERE id = ?').run(status, id)
  if (info.changes === 0) {
    return res.status(404).json({ error: 'Partner enquiry not found.' })
  }

  const updated = db.prepare('SELECT * FROM partner_enquiries WHERE id = ?').get(id)
  res.json({ enquiry: updated })
})
