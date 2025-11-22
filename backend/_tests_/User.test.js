const getUser = require('./async');

test('should return user object', async () => {
  const user = await getUser();
  expect(user).toHaveProperty('name', 'Pawan');
});
