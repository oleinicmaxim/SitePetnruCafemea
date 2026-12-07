test("diferența dintre toBe și toEqual", () => {
  expect(2 + 3).toBe(5);
  expect("Coffee" + " Point").toBe("Coffee Point");
  expect([1, 2]).toEqual([1, 2]);
  expect({ id: 1, cantitate: 2 }).toEqual({ id: 1, cantitate: 2 });
  expect([1, 2]).not.toBe([1, 2]);
});
