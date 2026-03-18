const assert = require('assert');
const createUser = require('../src/user');
const UserManager = require('../src/userManager');

console.log('Запуск тестів...');

(() => {
  const user = createUser({
    id: 1,
    name: 'Ivan',
    email: 'ivan@test.com',
    role: 'admin'
  });

  // getInfo
  assert.strictEqual(
    user.getInfo(),
    'Ivan (ivan@test.com) - admin'
  );

  // isAdmin
  assert.strictEqual(user.isAdmin(), true);

  // updateProfile (immutable)
  const updated = user.updateProfile({ name: 'Petro' });
  assert.strictEqual(updated.name, 'Petro');
  assert.strictEqual(user.name, 'Ivan'); // старий не змінився

  // email validation
  assert.throws(() => {
    createUser({ id: 2, name: 'Test', email: 'bademail' });
  });

  console.log('User тести пройдені');
})();

//
// Тести UserManager
//
(() => {
  const manager = UserManager();

  const u1 = manager.createUser({
    name: 'Ivan',
    email: 'ivan@test.com',
    role: 'user'
  });

  const u2 = manager.createUser({
    name: 'Admin',
    email: 'admin@test.com',
    role: 'admin'
  });

  // getUser
  assert.strictEqual(manager.getUser(u1.id).name, 'Ivan');

  // getAllUsers
  assert.strictEqual(manager.getAllUsers().length, 2);

  // getUsersByRole
  const admins = manager.getUsersByRole('admin');
  assert.strictEqual(admins.length, 1);
  assert.strictEqual(admins[0].name, 'Admin');

  // updateUser
  const updated = manager.updateUser(u1.id, { name: 'Petro' });
  assert.strictEqual(updated.name, 'Petro');

  // deleteUser
  const deleted = manager.deleteUser(u1.id);
  assert.strictEqual(deleted, true);
  assert.strictEqual(manager.getAllUsers().length, 1);

  // delete non-existing
  assert.strictEqual(manager.deleteUser(999), false);

  console.log('UserManager тести пройдені');
})();

console.log('Всі тести пройдені!');