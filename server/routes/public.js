import { Router } from 'express'
import crypto from 'node:crypto'
import { db } from '../db.js'

export const publicRouter = Router()

function attachVariants(products) {
  if (!products.length) return []
  const variants = db
    .prepare(
      `SELECT id, product_id, weight_label, weight_grams, price_inr, sku, in_stock, is_default
       FROM product_variants
       ORDER BY is_default DESC, weight_grams ASC, id ASC`
    )
    .all()

  const byProduct = new Map()
  for (const v of variants) {
    if (!byProduct.has(v.product_id)) byProduct.set(v.product_id, [])
    byProduct.get(v.product_id).push({
      ...v,
      in_stock: Boolean(v.in_stock),
      is_default: Boolean(v.is_default),
    })
  }

  return products.map((p) => ({
    ...p,
    featured: Boolean(p.featured),
    is_active: Boolean(p.is_active),
    variants: byProduct.get(p.id) || [],
  }))
}

publicRouter.get('/health', (_req, res) => {
  res.json({ ok: true, brand: 'NK Spices' })
})

publicRouter.get('/products', (req, res) => {
  const onlyFeatured = req.query.featured === 'true'
  const category = typeof req.query.category === 'string' ? req.query.category.trim() : ''

  let query = 'SELECT * FROM products WHERE is_active = 1'
  const params = []
  if (onlyFeatured) {
    query += ' AND featured = 1'
  }
  if (category && category !== 'All') {
    query += ' AND category = ?'
    params.push(category)
  }
  query += ' ORDER BY sort_order ASC, id ASC'

  const rows = db.prepare(query).all(...params)
  res.json({ products: attachVariants(rows) })
})

publicRouter.get('/products/:slug', (req, res) => {
  const row = db.prepare('SELECT * FROM products WHERE slug = ? AND is_active = 1').get(req.params.slug)
  if (!row) {
    return res.status(404).json({ error: 'Product not found' })
  }
  const [product] = attachVariants([row])
  res.json({ product })
})

publicRouter.post('/orders', (req, res) => {
  const { customerName, phone, email, deliveryAddress, notes, items } = req.body || {}

  if (!customerName?.trim() || !phone?.trim() || !email?.trim() || !deliveryAddress?.trim()) {
    return res.status(400).json({ error: 'Customer name, phone, email, and delivery address are required.' })
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(email).trim())) {
    return res.status(400).json({ error: 'Please provide a valid email address.' })
  }

  if (!Array.isArray(items) || items.length === 0) {
    return res.status(400).json({ error: 'Your cart is empty.' })
  }

  const getVariantStmt = db.prepare(`
    SELECT pv.*, p.name AS product_name, p.is_active AS product_active
    FROM product_variants pv
    JOIN products p ON p.id = pv.product_id
    WHERE pv.id = ? AND pv.product_id = ?
  `)

  const verifiedLines = []
  let totalInr = 0

  for (const item of items) {
    const productId = Number(item.productId)
    const variantId = Number(item.variantId)
    const quantity = Math.floor(Number(item.quantity))

    if (!Number.isInteger(productId) || !Number.isInteger(variantId) || !Number.isInteger(quantity) || quantity < 1 || quantity > 99) {
      return res.status(400).json({ error: 'Invalid item quantity or product selection.' })
    }

    const variant = getVariantStmt.get(variantId, productId)
    if (!variant || !variant.product_active || !variant.in_stock) {
      return res.status(400).json({ error: 'One or more selected product variants are currently unavailable.' })
    }

    const lineTotal = variant.price_inr * quantity
    totalInr += lineTotal
    verifiedLines.push({
      product_id: variant.product_id,
      variant_id: variant.id,
      product_name: variant.product_name,
      weight_label: variant.weight_label,
      unit_price_inr: variant.price_inr,
      quantity,
      line_total_inr: lineTotal,
    })
  }

  const now = new Date().toISOString()
  const datePart = now.slice(0, 10).replace(/-/g, '')
  const randPart = crypto.randomBytes(2).toString('hex').toUpperCase()
  const orderCode = `NK-${datePart}-${randPart}`

  db.exec('BEGIN')
  try {
    const custRes = db
      .prepare('INSERT INTO customers (name, phone, email, address, created_at) VALUES (?, ?, ?, ?, ?)')
      .run(
        customerName.trim(),
        phone.trim(),
        email.trim().toLowerCase(),
        deliveryAddress.trim(),
        now
      )

    const orderRes = db
      .prepare(
        `INSERT INTO orders (
          order_code, customer_id, customer_name, customer_phone, customer_email,
          delivery_address, notes, total_inr, payment_status, order_status, created_at, updated_at
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, 'pending_integration', 'Pending', ?, ?)`
      )
      .run(
        orderCode,
        custRes.lastInsertRowid,
        customerName.trim(),
        phone.trim(),
        email.trim().toLowerCase(),
        deliveryAddress.trim(),
        typeof notes === 'string' ? notes.trim() : '',
        totalInr,
        now,
        now
      )

    const insertLine = db.prepare(
      `INSERT INTO order_items (
        order_id, product_id, variant_id, product_name, weight_label, unit_price_inr, quantity, line_total_inr
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?)`
    )

    for (const line of verifiedLines) {
      insertLine.run(
        orderRes.lastInsertRowid,
        line.product_id,
        line.variant_id,
        line.product_name,
        line.weight_label,
        line.unit_price_inr,
        line.quantity,
        line.line_total_inr
      )
    }

    db.exec('COMMIT')

    res.status(201).json({
      order: {
        id: Number(orderRes.lastInsertRowid),
        orderCode,
        customerName: customerName.trim(),
        phone: phone.trim(),
        email: email.trim().toLowerCase(),
        deliveryAddress: deliveryAddress.trim(),
        notes: typeof notes === 'string' ? notes.trim() : '',
        totalInr,
        paymentStatus: 'pending_integration',
        orderStatus: 'Pending',
        createdAt: now,
        items: verifiedLines,
      },
    })
  } catch (err) {
    db.exec('ROLLBACK')
    console.error('Order creation error:', err)
    res.status(500).json({ error: 'Unable to record order at this time.' })
  }
})

publicRouter.post('/partners', (req, res) => {
  const { businessName, contactPerson, phone, email, cityState, message } = req.body || {}

  if (!businessName?.trim() || !contactPerson?.trim() || !phone?.trim() || !email?.trim() || !cityState?.trim()) {
    return res.status(400).json({ error: 'Business name, contact person, phone, email, and city/state are required.' })
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(email).trim())) {
    return res.status(400).json({ error: 'Please provide a valid email address.' })
  }

  const now = new Date().toISOString()
  const result = db
    .prepare(
      `INSERT INTO partner_enquiries (
        business_name, contact_person, phone, email, city_state, message, status, created_at
      ) VALUES (?, ?, ?, ?, ?, ?, 'New', ?)`
    )
    .run(
      businessName.trim(),
      contactPerson.trim(),
      phone.trim(),
      email.trim().toLowerCase(),
      cityState.trim(),
      typeof message === 'string' ? message.trim() : '',
      now
    )

  res.status(201).json({
    enquiry: {
      id: Number(result.lastInsertRowid),
      businessName: businessName.trim(),
      contactPerson: contactPerson.trim(),
      createdAt: now,
    },
  })
})
