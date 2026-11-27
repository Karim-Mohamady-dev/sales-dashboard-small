export interface Order {
  id: string
  date: string // ISO date
  customer: string
  product: string
  amount: number // GBP, integers
}

export interface StockItem {
  product: string
  left: number
}

// ---- Week 4 (current week): Mon 23 – Sun 29 November 2026 ----
// Daily totals: Mon 620, Tue 485, Wed 740, Thu 390, Fri 812, Sat 556, Sun 420
// The 14 orders below sum to exactly £4,023 — verified by script, see README.
export const WEEK_ORDERS: Order[] = [
  { id: 'FFS-233', date: '2026-11-23', customer: 'Mabel Hart', product: 'Woven Throw Blanket', amount: 340 },
  { id: 'FFS-234', date: '2026-11-23', customer: 'Theo Barnes', product: 'Ceramic Plant Pot', amount: 280 },
  { id: 'FFS-235', date: '2026-11-24', customer: 'Iris Doyle', product: 'Soy Candle — Fig & Cedar', amount: 260 },
  { id: 'FFS-236', date: '2026-11-24', customer: 'Noah Fletcher', product: 'Linen Tea Towels', amount: 225 },
  { id: 'FFS-237', date: '2026-11-25', customer: 'Ada Whitaker', product: 'Stoneware Mug Set', amount: 410 },
  { id: 'FFS-238', date: '2026-11-25', customer: 'Owen Marsh', product: 'Oak Serving Board', amount: 330 },
  { id: 'FFS-239', date: '2026-11-26', customer: 'Lena Brooks', product: 'Dried Flower Bouquet', amount: 215 },
  { id: 'FFS-240', date: '2026-11-26', customer: 'Sam Okafor', product: 'Handwoven Basket', amount: 175 },
  { id: 'FFS-241', date: '2026-11-27', customer: 'Ruby Lawson', product: 'Linen Cushion Cover', amount: 465 },
  { id: 'FFS-242', date: '2026-11-27', customer: 'Eli Grant', product: 'Brass Candle Holder', amount: 347 },
  { id: 'FFS-243', date: '2026-11-28', customer: 'June Park', product: 'Ceramic Vase', amount: 310 },
  { id: 'FFS-244', date: '2026-11-28', customer: 'Max Bell', product: 'Herb Planter Box', amount: 246 },
  { id: 'FFS-245', date: '2026-11-29', customer: 'Clara Moss', product: 'Cotton Table Runner', amount: 240 },
  { id: 'FFS-246', date: '2026-11-29', customer: 'Hugo Reid', product: 'Wool Cushion', amount: 180 },
]

// ---- Earlier weeks (for the month view) ----
// Week 1 (2–8 Nov): £3,500 · Week 2 (9–15 Nov): £3,680 · Week 3 (16–22 Nov): £3,915
// Month total = 3,500 + 3,680 + 3,915 + 4,023 = £15,118
export const EARLIER_ORDERS: Order[] = [
  // Week 1 — 2–8 November 2026
  { id: 'FFS-201', date: '2026-11-02', customer: 'Poppy Lane', product: 'Woven Throw Blanket', amount: 290 },
  { id: 'FFS-202', date: '2026-11-02', customer: 'Arthur Cole', product: 'Ceramic Vase', amount: 220 },
  { id: 'FFS-203', date: '2026-11-03', customer: 'Nina Walsh', product: 'Stoneware Mug Set', amount: 430 },
  { id: 'FFS-204', date: '2026-11-04', customer: 'Felix Grant', product: 'Oak Serving Board', amount: 360 },
  { id: 'FFS-205', date: '2026-11-04', customer: 'Mia Thornton', product: 'Soy Candle — Fig & Cedar', amount: 250 },
  { id: 'FFS-206', date: '2026-11-05', customer: 'Leo Marsh', product: 'Handwoven Basket', amount: 380 },
  { id: 'FFS-207', date: '2026-11-06', customer: 'Ella Sutton', product: 'Linen Cushion Cover', amount: 400 },
  { id: 'FFS-208', date: '2026-11-06', customer: 'Jack Nolan', product: 'Brass Candle Holder', amount: 320 },
  { id: 'FFS-209', date: '2026-11-07', customer: 'Grace Ellison', product: 'Dried Flower Bouquet', amount: 495 },
  { id: 'FFS-210', date: '2026-11-08', customer: 'Oscar Webb', product: 'Herb Planter Box', amount: 200 },
  { id: 'FFS-211', date: '2026-11-08', customer: 'Lily Chen', product: 'Cotton Table Runner', amount: 155 },
  // Week 2 — 9–15 November 2026
  { id: 'FFS-212', date: '2026-11-09', customer: 'Tom Avery', product: 'Wool Cushion', amount: 480 },
  { id: 'FFS-213', date: '2026-11-10', customer: 'Sofia Marsh', product: 'Ceramic Plant Pot', amount: 300 },
  { id: 'FFS-214', date: '2026-11-10', customer: 'Ben Osei', product: 'Linen Tea Towels', amount: 260 },
  { id: 'FFS-215', date: '2026-11-11', customer: 'Hannah Reid', product: 'Stoneware Mug Set', amount: 420 },
  { id: 'FFS-216', date: '2026-11-12', customer: 'Lucas Ford', product: 'Oak Serving Board', amount: 380 },
  { id: 'FFS-217', date: '2026-11-12', customer: 'Amy Slater', product: 'Soy Candle — Fig & Cedar', amount: 260 },
  { id: 'FFS-218', date: '2026-11-13', customer: 'Daniel Moss', product: 'Woven Throw Blanket', amount: 590 },
  { id: 'FFS-219', date: '2026-11-14', customer: 'Freya Nash', product: 'Ceramic Vase', amount: 340 },
  { id: 'FFS-220', date: '2026-11-14', customer: 'Oliver Pratt', product: 'Handwoven Basket', amount: 270 },
  { id: 'FFS-221', date: '2026-11-15', customer: 'Chloe Bain', product: 'Dried Flower Bouquet', amount: 380 },
  // Week 3 — 16–22 November 2026
  { id: 'FFS-222', date: '2026-11-16', customer: 'Harry Lowe', product: 'Linen Cushion Cover', amount: 540 },
  { id: 'FFS-223', date: '2026-11-17', customer: 'Isla Kane', product: 'Brass Candle Holder', amount: 270 },
  { id: 'FFS-224', date: '2026-11-17', customer: 'George Hale', product: 'Herb Planter Box', amount: 225 },
  { id: 'FFS-225', date: '2026-11-18', customer: 'Evie Cross', product: 'Stoneware Mug Set', amount: 390 },
  { id: 'FFS-226', date: '2026-11-18', customer: 'Alfie Dunn', product: 'Cotton Table Runner', amount: 290 },
  { id: 'FFS-227', date: '2026-11-19', customer: 'Molly Vance', product: 'Handwoven Basket', amount: 430 },
  { id: 'FFS-228', date: '2026-11-20', customer: 'Charlie Moon', product: 'Woven Throw Blanket', amount: 405 },
  { id: 'FFS-229', date: '2026-11-20', customer: 'Daisy Frost', product: 'Soy Candle — Fig & Cedar', amount: 300 },
  { id: 'FFS-230', date: '2026-11-21', customer: 'Archie Vale', product: 'Ceramic Plant Pot', amount: 620 },
  { id: 'FFS-231', date: '2026-11-22', customer: 'Rosie Quinn', product: 'Dried Flower Bouquet', amount: 245 },
  { id: 'FFS-232', date: '2026-11-22', customer: 'Finn Doyle', product: 'Linen Tea Towels', amount: 200 },
]

export const MONTH_ORDERS: Order[] = [...EARLIER_ORDERS, ...WEEK_ORDERS]

export const LOW_STOCK: StockItem[] = [
  { product: 'Linen Cushion Cover', left: 2 },
  { product: 'Ceramic Vase', left: 3 },
  { product: 'Brass Candle Holder', left: 3 },
  { product: 'Soy Candle — Fig & Cedar', left: 4 },
  { product: 'Dried Flower Bouquet', left: 5 },
]

export const MONTH_TARGET = 20000
