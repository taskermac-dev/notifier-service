export function createOrder(item) {
  if (!item) {
    throw new Error('item required');
  }
  return { item, status: 'created' };
}

export function cancelOrder(order) {
  return { ...order, status: 'cancelled' };
}

export function addLineItem(order, item) {
  return { ...order, items: [...(order.items || []), item] };
}

export function totalItems(order) {
  return (order.items || []).length;
}

export function subtotal(order) {
  return (order.items || []).reduce((s, i) => s + i.price, 0);
}

export function markPaid(order) {
  return { ...order, paid: true };
}

// shipOrder is intentionally untested (drives the "uncovered" lines).
export function shipOrder(order) {
  const shipped = { ...order, status: 'shipped' };
  return shipped;
}
