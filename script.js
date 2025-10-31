// /The First
//String Manipulation
//reversing a String
function reverseString(str) {
  return str.split("").reverse().join("");
}

console.log(reverseString("Hannah"));

//count characters
function countCharacters(str) {
  return str.length;
}

console.log(countCharacters("JavaScript")); 
// Output: 10

// Capitalize Words
function capitalizeWords(sentence) {
  return sentence
    .split(" ")
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

console.log(capitalizeWords("its a windy day")); 
// Output: "Its a Windy Day"


// THe second--- Array
let numbers = [3, 7, 2, 9, 5];

//Write functions to find the maximum and minimum values in an array of numbers.
//finding maximum
function findMax(arr) {
  return Math.max(...arr);
}
console.log(findMax(numbers)); 
// Output: 9

// Finding Mininmum
function findMin(arr) {
  return Math.max(...arr);
}
console.log(findMin(numbers)); 
// Output: 2

//Sum of Array: Create a function that calculates the sum of all elements in an array.
function sumArray(arr) {
  return arr.reduce((sum, num) => sum + num, 0);
}

console.log(sumArray(numbers)); 
// Output: 26

// Filter Array: Implement a function that filters out elements from an array based on a given condition.
function filterArray(arr, conditionFn) {
  return arr.filter(conditionFn);
}

console.log(filterArray(numbers, num => num % 2 === 0)); 
// Output: [2]


//Mathematical Functions
// Factorial
function factorial(n) {
  if (n === 0 || n === 1) return 1;
  return n * factorial(n - 1);
}
console.log(factorial(5));


// Prime Number Check
function isPrime(num) {
  if (num <= 1) return false;
  for (let i = 2; i <= Math.sqrt(num); i++) {
    if (num % i === 0) return false;
  }
  return true;
}
console.log(isPrime(7));
console.log (isPrime(10));


// Fibonacci Sequence
function fibonacci(n) {
  let sequence = [0, 1];
  for (let i = 2; i < n; i++) {
    sequence.push(sequence[i - 1] + sequence[i - 2]);
  }
  return sequence.slice(0, n);
}
console.log (fibonacci(7));