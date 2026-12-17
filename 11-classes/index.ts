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

class Account {
  public owner = 'Ada';
  protected balance = 0;
  private pin = 1234;
  readonly id = 'acc-1';
}

interface Labeled {
  label(): string;
}

class Admin extends Person implements Labeled {
  constructor(name: string) {
    super(name);
  }
  label() { return `Admin ${this.name}`; }
}

const acc = new Account();
// acc.pin = 0;  // Error

// Public: available everywhere, including outside the class.
// This is the default modifier, so it is useful for the class's public API.
class PublicProfile {
  public username: string;

  constructor(username: string) {
    this.username = username;
  }

  public showProfile() {
    return `Viewing ${this.username}`;
  }
}

const profile = new PublicProfile('Ada');
console.log(profile.username); // Accessible outside the class

// Constructor parameter properties provide a shortcut for public/private/protected fields.
class Product {
  constructor(
    public name: string,
    private price: number,
    protected stock: number,
  ) {}

  getDisplayName() {
    return `${this.name} (${this.stock} available)`;
  }
}

const laptop = new Product('Laptop', 1200, 5);
console.log(laptop.name); // Public: accessible outside the class
console.log(laptop.getDisplayName());
// laptop.price = 1000; // Error: private
// laptop.stock = 10; // Error: protected

// Protected: available inside the base class and its subclasses,
// but not from outside the class hierarchy.
class Employee {
  protected salary: number;

  constructor(salary: number) {
    this.salary = salary;
  }
}

class Manager extends Employee {
  giveRaise(amount: number) {
    this.salary += amount; // Allowed because Manager inherits Employee
  }

  getSalary() {
    return this.salary;
  }
}

const manager = new Manager(5000);
manager.giveRaise(500);
console.log(manager.getSalary());
// console.log(manager.salary); // Error: protected

// Private: implementation details that can only be used inside the class.
class BankAccount {
  private balance = 0;

  deposit(amount: number) {
    if (amount <= 0) {
      return 'Deposit must be positive';
    }

    this.balance += amount;
    return this.balance;
  }

  withdraw(amount: number) {
    if (amount > this.balance) {
      return 'Insufficient funds';
    }

    this.balance -= amount;
    return this.balance;
  }

  getBalance() {
    return this.balance;
  }
}

const bankAccount = new BankAccount();
bankAccount.deposit(200);
bankAccount.withdraw(50);
console.log(bankAccount.getBalance());
// bankAccount.balance = 1000000; // Error: private implementation detail

// Readonly: can be assigned during initialization but not changed later.
class CustomerOrder {
  readonly orderId: string;

  constructor(orderId: string) {
    this.orderId = orderId;
  }
}

const order = new CustomerOrder('ORDER-123');
console.log(order.orderId);
// order.orderId = 'ORDER-456'; // Error: readonly