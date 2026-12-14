import { getUser, listUsers, findUser, updateUser } from '../user';

test('getUser returns a user', () => {
  expect(getUser('1')).toEqual({ id: '1', name: 'user-1' });
});

test('getUser throws on empty id', () => {
  expect(() => getUser('')).toThrow('id required');
});

test('listUsers maps ids', () => {
  expect(listUsers(['1', '2'])).toEqual([
    { id: '1', name: 'user-1' },
    { id: '2', name: 'user-2' },
  ]);
});

test('findUser finds by id', () => {
  const users = [{ id: '1' }, { id: '2' }];
  expect(findUser(users, '2')).toEqual({ id: '2' });
});

test('updateUser returns null without a name', () => {
  expect(updateUser('1', '')).toBeNull();
});

test('updateUser returns the updated user', () => {
  expect(updateUser('1', 'bob')).toEqual({ id: '1', name: 'bob' });
});
