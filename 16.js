
const fruits = ['apple', 'banana', 'orange'];
const moreFruits = [...fruits, 'grape', 'mango'];
console.log(moreFruits);
const arr1 = [1, 2, 3];
const arr2 = [4, 5, 6];
const merged = [...arr1, ...arr2];
console.log(merged);


const person = { name: 'John', age: 30 };
const personCopy = { ...person };
console.log(personCopy);


const obj1 = { a: 1, b: 2 };
const obj2 = { c: 3, d: 4 };
const mergedObj = { ...obj1, ...obj2 };
console.log(mergedObj);


function sum(x, y, z) {
    return x + y + z;
}
const numbers = [1, 2, 3];
console.log(sum(...numbers));

const user = { name: 'Alice' };
const updatedUser = { ...user, age: 25, city: 'New York' };
console.log(updatedUser); 