// 27
function reverseArray(arr) {
  return arr.slice().reverse();
}

// 28
function reverseString(str) {
  return str.split('').reverse().join('');
}

// 29
function toUpper(str) {
  return str.toUpperCase();
}

// 30
function trimString(str) {
  return str.trim();
}

// 31
function mergeArrays(arr1, arr2) {
  return arr1.concat(arr2);
}

// 32
function findMax(arr) {
  return Math.max(...arr);
}

// 33
function findMin(arr) {
  return Math.min(...arr);
}

// 34
function countChar(str, char) {
  let count = 0;
  for (let c of str) {
    if (c === char) count++;
  }
  return count;
}

// 35
function splitToWords(str) {
  return str.split(' ');
}

// 36
function hasNegative(arr) {
  for (let n of arr) {
    if (n < 0) return true;
  }
  return false;
}

// 37
function wordsLengths(arr) {
  return arr.map(word => word.length);
}

// 38
function numsToStrings(arr) {
  return arr.map(num => String(num));
}

// 39
function repeatStr(str, n) {
  let result = "";
  for (let i = 0; i < n; i++) {
    result += str;
  }
  return result;
}

// 40
function removeLast(arr) {
  return arr.slice(0, arr.length - 1);
}

// 41
function factorial(n) {
  let result = 1;
  for (let i = 2; i <= n; i++) {
    result *= i;
  }
  return result;
}

// 42
function randomTen() {
  return Math.floor(Math.random() * 10) + 1;
}

// 43
function endsWith(str, char) {
  return str[str.length - 1] === char;
}

// 44
function countVowels(str) {
  let count = 0;
  for (let c of str.toLowerCase()) {
    if ("aeiou".includes(c)) count++;
  }
  return count;
}

// 45
function removeDuplicates(arr) {
  return [...new Set(arr)];
}

// 46
function sortAsc(arr) {
  return arr.slice().sort((a, b) => a - b);
}

// 47
function sortDesc(arr) {
  return arr.slice().sort((a, b) => b - a);
}

// 48
function isPalindrome(str) {
  const s = str.toLowerCase();
  return s === s.split('').reverse().join('');
}

// 49
function capitalizeWords(str) {
  return str
    .split(' ')
    .map(w => w.charAt(0).toUpperCase() + w.slice(1))
    .join(' ');
}

// 50
function getIntersection(arr1, arr2) {
  return arr1.filter(x => arr2.includes(x));
}

// 51
function decimalToBinary(n) {
  return n.toString(2);
}

// 52
function wordCount(str) {
  return str.trim().split(/\s+/).length;
}

// 53
function replaceWord(str, oldW, newW) {
  return str.split(oldW).join(newW);
}

// 54
function isPrime(n) {
  if (n < 2) return false;
  for (let i = 2; i <= Math.sqrt(n); i++) {
    if (n % i === 0) return false;
  }
  return true;
}

// 55
function getNames(users) {
  return users.map(user => user.name);
}

// 56
function calcAge(birthYear) {
  return new Date().getFullYear() - birthYear;
}

// 57
function randomHexColor() {
  return "#" + Math.floor(Math.random() * 16777215).toString(16).padStart(6, "0");
}

// 58
function isSorted(arr) {
  for (let i = 1; i < arr.length; i++) {
    if (arr[i] < arr[i - 1]) return false;
  }
  return true;
}

// 59
function mergeObjects(obj1, obj2) {
  return { ...obj1, ...obj2 };
}

// 60
function sumDigits(n) {
  return String(Math.abs(n))
    .split('')
    .reduce((sum, d) => sum + Number(d), 0);
}

// 61
function flattenArray(arr) {
  return arr.flat();
}

// 62
function delay(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

// 63
async function fetchData(url) {
  const res = await fetch(url);
  return res.json();
}

// 64
function objectToQueryString(obj) {
  return Object.keys(obj)
    .map(k => `${k}=${encodeURIComponent(obj[k])}`)
    .join('&');
}

// 65
function deepEqual(obj1, obj2) {
  return JSON.stringify(obj1) === JSON.stringify(obj2);
}

// 66
function uniqueOnly(arr) {
  return arr.filter(x => arr.indexOf(x) === arr.lastIndexOf(x));
}

// 67
function chunkArray(arr, size) {
  const result = [];
  for (let i = 0; i < arr.length; i += size) {
    result.push(arr.slice(i, i + size));
  }
  return result;
}

// 68
function daysBetween(date1, date2) {
  const d1 = new Date(date1);
  const d2 = new Date(date2);
  const diff = Math.abs(d2 - d1);
  return Math.floor(diff / (1000 * 60 * 60 * 24));
}