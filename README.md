# Session 2: TypeScript Essentials

TypeScript is JavaScript with types. The compiler checks your code before it runs, and your editor uses the same information to suggest and correct as you type. Angular is written in TypeScript, so everything in this session shows up in every Angular file you write.

To experiment without installing anything, use the [TypeScript Playground](https://www.typescriptlang.org/play) in your browser.

## Goals

By the end of this session you can:

- Install TypeScript and compile a file
- Use primitive, array and object types
- Let inference work, and name types with aliases
- Write typed functions, interfaces and classes

## Learn

### 1. Install TypeScript

You need Node.js and npm. TypeScript's compiler is called `tsc`.

```bash
node -v
npm install -g typescript
tsc --version
tsc --init
tsc index.ts --ignoreConfig
node index.js
```

| Command | What it does |
|---|---|
| `npm install -g typescript` | Installs the compiler for your whole machine |
| `tsc --version` | Checks that the install worked |
| `tsc --init` | Creates a `tsconfig.json` with the compiler settings |
| `tsc index.ts --ignoreConfig` | Compiles `index.ts` into `index.js` |
| `node index.js` | Runs the compiled JavaScript |

### 2. Why types?

A type is written after a colon. JavaScript would happily accept `qty = "two"`. TypeScript reports it in your editor, before the code runs.

```ts
let price: number = 79.99;
let qty: number = 2;

qty = 'two';  // Error
```

Types are removed when the code is built. They exist to help you while you write.

### 3. Base types and primitives

```ts
let userName: string = 'Ada';
let age: number = 36;
let active: boolean = true;
let big: bigint = 10n;
let uid: symbol = Symbol('id');
let nothing: null = null;
let notSet: undefined = undefined;
```

- `string`, `number` and `boolean` cover most values.
- `bigint`, `symbol`, `null` and `undefined` are the other primitives.

### 4. Array and object types

An **Array** is a list of values. `readonly` blocks changes.

```ts
const tags: string[] = ['ts', 'ng'];
const flags: boolean[] = [true, false];
const pair: [string, number] = ['Ada', 36];
const frozen: readonly string[] = ['a', 'b'];

tags.push(42);  // Error
frozen.push('c');  // Error
```

**Objects.** Object literal notation in TypeScript involves creating objects directly using curly braces {} with key-value pairs.

```ts
const character = {
    firstName: "Daffy",
    lastName: "Duck",
    age: 30
};

console.log(`Hello, ${character.firstName} ${character.lastName}!`);
```

### 5. Type inference

You do not have to write every type. TypeScript works them out from the values you assign. `const` keeps the exact literal value, and objects and arrays are inferred too. Hover over a name in your editor to see its type.

```ts
let hours = 3; // number
const city = 'Oslo'; // 'Oslo'
const list = [1, 2, 3]; // number[]
const point = { x: 1, y: 2 };

hours = 'four';  // Error
point.x = 'one';  // Error
```


### 6. Union types and type aliases

**Unions.** A value can be one of several types. Join them with `|`. String literals limit a value to specific strings.

```ts
let userId: string | number = 'abc';
userId = 42;
userId = true;  // Error

let level: 'low' | 'high' = 'low';
level = 'medium';  // Error
```

**Aliases.** `type` gives a type a name, so you can reuse a union or an object shape anywhere a type goes.

```ts
type Id = string | number;
type Level = 'low' | 'high';
type Point = { x: number; y: number };

const origin: Point = { x: 0, y: 0 };
let priority: Level = 'high';

priority = 'urgent';  // Error
```

### 7. Functions and function types

**Functions.** Type every parameter and the return value. `b = 0` sets a default, `name?` makes a parameter optional, and `void` means nothing is returned.

```ts
function add(a: number, b: number): number {
  return a + b;
}

function greet(name?: string): string {
  return name ? `Hello, ${name}` : 'Hello';
}

function logAll(parts: string[]): void {
  console.log(parts);
}
```

### 8. Narrowing unions

Inside a function, a union value could be either type. Check with `typeof` to narrow it. Inside each branch the type is exact, so only the right methods are allowed.

```ts
type Id = string | number;

function showId(id: Id) {
  if (typeof id === 'string') {
    return id.toUpperCase();
  }
  return id.toFixed(0);
}
```

### 9. any, unknown and never

| Type | Meaning | Use it |
|---|---|---|
| `any` | Turns type checking off | Rarely, and only as a last resort |
| `unknown` | Could be anything; you must check before using it | When the type truly is not known yet |

```ts
let anything: any = 'hi';

function show(value: unknown) {
  if (typeof value === 'string') {
    console.log(value.toUpperCase());
  }
}
```

### 10. Interfaces

An interface describes the shape of an object. Optional properties end with `?`, and `extends` builds on another interface. Interfaces exist only at compile time, so they add nothing to the JavaScript that runs.

```ts
interface Book {
  id: string;
  title: string;
  subtitle?: string;
}

interface Ebook extends Book {
  sizeMb: number;
}
```

`type` and `interface` overlap. A type alias can name any type, including unions. An interface describes an object shape and can be extended. For object shapes either works, so follow your team's convention.

### 11. Classes

A class has fields, a constructor and methods. `this` refers to the current object. Create objects with `new`.

```ts
class Person {
  name: string;
  constructor(name: string) {
    this.name = name;
  }
  greet() {
    return `Hi, ${this.name}`;
  }
}
const ada = new Person('Ada');
```

**Access modifiers** control who can use a member.

| Modifier | Visible |
|---|---|
| `public` | Everywhere (the default) |
| `protected` | In the class and its subclasses |
| `private` | Only inside the class |
| `readonly` | Can be set once, then not changed |

```ts
class Account {
  public owner = 'Ada';
  protected balance = 0;
  private pin = 1234;
  readonly id = 'acc-1';
}

const acc = new Account();
acc.pin = 0;  // Error
```

**Inheritance.** `extends` reuses another class, and `super()` calls the parent constructor. `implements` promises that a class matches an interface. Subclasses inherit fields and methods.

```ts
interface Labeled {
  label(): string;
}

class Admin extends Person implements Labeled {
  constructor(name: string) {
    super(name);
  }
  label() { return `Admin ${this.name}`; }
}
```

### 12. Modules

Each file is a module. `export` what others may use and `import` what you need. Keep files small and focused.

```ts
// book.ts
export interface Book {
  id: string;
  title: string;
}

// library.ts
import { Book } from './book';

export const books: Book[] = [];
```

### 13. Generics

A generic takes a type as a parameter. `T` is a placeholder that is filled in when you use it, and the compiler usually works it out from your arguments.

```ts
function first<T>(items: T[]): T {
  return items[0];
}

first(['a', 'b']); // string
first([1, 2, 3]); // number

interface Box<T> {
  value: T;
}
const box: Box<number> = { value: 42 };
```

You will read generics more than you write them.

## Summary

| Idea | Remember |
|---|---|
| Types | Written after a colon, removed at build time |
| Inference | Annotate parameters, infer the rest |
| Unions | `A \| B`, then narrow with `typeof` |
| Aliases and interfaces | Name a shape once and reuse it |
| Functions | Type the parameters and the return value |
| Classes | Fields, constructor, methods, and `public`, `protected`, `private`, `readonly` |
| Generics | A type parameter such as `T`; mostly read, rarely written |

## Read more

- [Everyday types](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
- [Narrowing](https://www.typescriptlang.org/docs/handbook/2/narrowing.html)
- [More on functions](https://www.typescriptlang.org/docs/handbook/2/functions.html)
- [Object types](https://www.typescriptlang.org/docs/handbook/2/objects.html)
- [Classes](https://www.typescriptlang.org/docs/handbook/2/classes.html)
- [Generics](https://www.typescriptlang.org/docs/handbook/2/generics.html)
- [Modules](https://www.typescriptlang.org/docs/handbook/2/modules.html)
- [Utility types](https://www.typescriptlang.org/docs/handbook/utility-types.html)