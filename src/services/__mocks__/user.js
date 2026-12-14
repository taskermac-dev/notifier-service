// Manual mock for src/services/user.js
export function getUser(id) {
  const user = { id, name: `mock-${id}` };
  return user;
}

export function listUsers(ids) {
  const users = ids.map((id) => ({ id, name: `mock-${id}` }));
  return users;
}

export function findUser(users, id) {
  const found = users.find((u) => u.id === id);
  return found;
}

export function deleteUser(id) {
  const msg = `mock-deleted ${id}`;
  return msg;
}
