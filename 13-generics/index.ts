function first<T>(items: T[]): T {
  return items[0];
}

first(['a', 'b']); // string
first([1, 2, 3]); // number

interface Box<T> {
  value: T;
}
const box: Box<number> = { value: 42 };
