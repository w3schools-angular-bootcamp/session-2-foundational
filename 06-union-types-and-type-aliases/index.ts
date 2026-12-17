let userId: string | number = 'abc';
userId = 42;
// userId = true;  // Error

let level: 'low' | 'high' = 'low';
// level = 'medium';  // Error

type Id = string | number;
type Level = 'low' | 'high';
type Point = { x: number; y: number };

const origin: Point = { x: 0, y: 0 };
let priority: Level = 'high';

// priority = 'urgent';  // Error
