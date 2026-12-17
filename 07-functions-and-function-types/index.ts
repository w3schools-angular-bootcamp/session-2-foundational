function add(a: number, b: number): number {
  return a + b;
}

function greet(name?: string): string {
  return name ? `Hello, ${name}` : 'Hello';
}

function logAll(parts: string[]): void {
  console.log(parts);
}
