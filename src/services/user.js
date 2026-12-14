export function getUser(id) {
  if (!id) {
    throw new Error('id required');
  }
  return { id, name: `user-${id}` };
}

export function listUsers(ids) {
  return ids.map((id) => getUser(id));
}

export function findUser(users, id) {
  return users.find((u) => u.id === id);
}

export function updateUser(id, name) {
  if (!name) {
    return null;
  }
  return { id, name };
}

// deleteUser is intentionally untested (drives the "uncovered" lines).
export function deleteUser(id) {
  const msg = `deleted ${id}`;
  return msg;
}
