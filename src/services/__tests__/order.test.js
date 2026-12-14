import {
  createOrder, cancelOrder, addLineItem, totalItems, subtotal, markPaid,
} from '../order';

test('createOrder returns a created order', () => {
  expect(createOrder('book')).toEqual({ item: 'book', status: 'created' });
});

test('createOrder throws on empty item', () => {
  expect(() => createOrder('')).toThrow('item required');
});

test('cancelOrder sets cancelled', () => {
  expect(cancelOrder({ item: 'book', status: 'created' })).toEqual({
    item: 'book',
    status: 'cancelled',
  });
});

test('addLineItem adds an item', () => {
  expect(addLineItem({ items: [] }, { price: 5 })).toEqual({
    items: [{ price: 5 }],
  });
});

test('totalItems counts items', () => {
  expect(totalItems({ items: [{}, {}] })).toBe(2);
});

test('subtotal sums prices', () => {
  expect(subtotal({ items: [{ price: 5 }, { price: 7 }] })).toBe(12);
});

test('markPaid sets paid', () => {
  expect(markPaid({})).toEqual({ paid: true });
});
