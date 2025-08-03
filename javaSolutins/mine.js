///Q1.

let productA = "Laptop";
let productB = "Smartphone";

let temp = productA;
productA = productB;
productB = temp;

//Q2 

function assignSection(ticketNumber) {
  if (ticketNumber % 2 === 0) {
    return "Section A";
  } else {
    return "Section B";
  }
}

//Q3

function factorial(n) {
  let result = 1;
  for (let i = 2; i <= n; i++) {
    result *= i;
  }
  return result;
}

///Q4

function isPalindrome(username) {
  let reversed = username.split("").reverse().join("");
  return username === reversed;
}


////Q5

function findLargest(a, b, c) {
  if (a >= b && a >= c) {
    return a;
  } else if (b >= a && b >= c) {
    return b;
  } else {
    return c;
  }
}

//Q6

function fibonacci(n) {
  let sequence = [];
  for (let i = 0; i < n; i++) {
    if (i === 0 || i === 1) {
      sequence.push(1);
    } else {
      sequence.push(sequence[i - 1] + sequence[i - 2]);
    }
  }
  return sequence;
}

//Q7

function sumOfDigits(number) {
  let sum = 0;
  let numStr = number.toString();
  for (let i = 0; i < numStr.length; i++) {
    sum += Number(numStr[i]);
  }
  return sum;
}

//Q8

function isPrime(num) {
  if (num <= 1) return false;
  for (let i = 2; i <= Math.sqrt(num); i++) {
    if (num % i === 0) return false;
  }
  return true;
}

//Q9

function reverseString(str) {
  return str.split("").reverse().join("");
}


//Q10

function factorialLoop(n) {
  let result = 1;
  for (let i = 1; i <= n; i++) {
    result *= i;
  }
  return result;
}

//Q11

function gcd(a, b) {
  while (b !== 0) {
    let temp = b;
    b = a % b;
    a = temp;
  }
  return a;
}

//Q12

function isPerfectNumber(num) {
  let sum = 0;
  for (let i = 1; i < num; i++) {
    if (num % i === 0) {
      sum += i;
    }
  }
  return sum === num && num !== 0;
}

//Q13

function gcd(a, b) {
  while (b !== 0) {
    let temp = b;
    b = a % b;
    a = temp;
  }
  return a;
}

function lcm(a, b) {
  return (a * b) / gcd(a, b);
}

///Q14

function removeDuplicates(arr) {
  return [...new Set(arr)];
}


///Q15

function sumArray(arr) {
  let sum = 0;
  for (let i = 0; i < arr.length; i++) {
    sum += arr[i];
  }
  return sum;
}

//Q16

function findMax(arr) {
  let max = arr[0];
  for (let i = 1; i < arr.length; i++) {
    if (arr[i] > max) {
      max = arr[i];
    }
  }
  return max;
}

//Q17
function findMin(arr) {
  let min = arr[0];
  for (let i = 1; i < arr.length; i++) {
    if (arr[i] < min) {
      min = arr[i];
    }
  }
  return min;
}

//Q18

function findCommonElements(arr1, arr2) {
  return arr1.filter(item => arr2.includes(item));
}

//Q19
function countOccurrences(arr, value) {
  let count = 0;
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] === value) {
      count++;
    }
  }
  return count;
}

//Q20
function findIndex(arr, value) {
  return arr.indexOf(value);
}

//Q21
function sortAscending(arr) {
  return arr.sort((a, b) => a - b);
}

//Q22
function stringToArray(str) {
  return str.split("");
}

//Q23
function arrayToString(arr) {
  return arr.join("");
}

//Q24
function getStringLength(str) {
  return str.length;
}

//Q25
function toUpperCase(str) {
  return str.toUpperCase();
}

//Q26
function toLowerCase(str) {
  return str.toLowerCase();
}

//Q27
function containsSubstring(str, sub) {
  return str.includes(sub);
}

//Q28
function trimString(str) {
  return str.trim();
}

//Q29
function getCharAt(str, index) {
  return str.charAt(index);
}

//Q30
function startsWith(str, prefix) {
  return str.startsWith(prefix);
}

//Q31
function endsWith(str, suffix) {
  return str.endsWith(suffix);
}

//Q32
function extractSubstring(str, start, length) {
  return str.substr(start, length);
}

//Q33
function countdown() {
  let time = 10;
  let timer = setInterval(() => {
    time--;
    if (time <= 0) {
      clearInterval(timer);
    }
  }, 1000);
}

//Q34
function getRandomBetween(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

//Q35
function numberToString(num) {
  return num.toString();
}

//Q36
function stringToNumber(str) {
  return Number(str);
}

//Q37
function getCurrentDateTime() {
  return new Date();
}

//Q38
function getDayOfWeek() {
  const days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  return days[new Date().getDay()];
}

//Q39
function containsElement(arr, value) {
  return arr.includes(value);
}

//Q40
function getArrayLength(arr) {
  return arr.length;
}


