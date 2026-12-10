export const unit = p => (p.sale != null ? p.sale : p.price)
export const money = n => '$' + (Number.isInteger(n) ? n : n.toFixed(2))
