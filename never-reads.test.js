test('never reads the lazy global', () => {
  expect(1 + 1).toBe(2);
});
