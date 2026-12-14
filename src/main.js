import { getUser } from './services/user';
import { createOrder } from './services/order';

export function start() {
  const user = getUser('1');
  const order = createOrder('starter');
  const summary = { user, order };
  return summary;
}
