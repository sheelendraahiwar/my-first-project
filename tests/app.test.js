const { isDuplicateComplaint } = require('../script');

test('Detects repeated complaint accurately', () => {
  const sampleList = [{ description: 'Internet is not working' }];
  expect(isDuplicateComplaint('internet is not working', sampleList)).toBe(true);
});

test('Allows new unique complaint', () => {
  const sampleList = [{ description: 'Internet is not working' }];
  expect(isDuplicateComplaint('Server is down', sampleList)).toBe(false);
});
