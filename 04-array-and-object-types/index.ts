const tags: string[] = ['ts', 'ng'];
const flags: boolean[] = [true, false];
const pair: [string, number] = ['Ada', 36];
const frozen: readonly string[] = ['a', 'b'];

// tags.push(42);  // Error
// frozen.push('c');  // Error

const character = {
    firstName: "Daffy",
    lastName: "Duck",
    age: 30,
};

console.log(`Hello, ${character.firstName} ${character.lastName}!`);
