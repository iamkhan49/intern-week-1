// Day 1 — 15 programming problems. Each function is small, named clearly,
// and tested in exercises.test.js. Time complexity is noted where useful.

function reverseString(str) { // O(n)
  let out = "";
  for (let i = str.length - 1; i >= 0; i--) out += str[i];
  return out;
}
function isPalindrome(str) {
  const s = String(str).toLowerCase().replace(/[^a-z0-9]/g, "");
  return s === reverseString(s);
}
function largest(arr) { return arr.length ? Math.max(...arr) : null; }
function secondLargest(arr) {
  const unique = [...new Set(arr)].sort((a, b) => b - a);
  return unique.length > 1 ? unique[1] : null;
}
function removeDuplicates(arr) { return [...new Set(arr)]; }
function findMissingNumber(arr) { // numbers 1..n+1 with one missing
  const n = arr.length + 1;
  const expected = (n * (n + 1)) / 2;
  return expected - arr.reduce((a, b) => a + b, 0);
}
function findDuplicate(arr) {
  const seen = new Set();
  for (const x of arr) { if (seen.has(x)) return x; seen.add(x); }
  return null;
}
function charFrequency(str) {
  const map = {};
  for (const ch of str) map[ch] = (map[ch] || 0) + 1;
  return map;
}
function firstNonRepeating(str) {
  const freq = charFrequency(str);
  for (const ch of str) if (freq[ch] === 1) return ch;
  return null;
}
function mergeSortedArrays(a, b) { // O(n+m), two pointers
  const out = []; let i = 0, j = 0;
  while (i < a.length && j < b.length) out.push(a[i] <= b[j] ? a[i++] : b[j++]);
  return out.concat(a.slice(i), b.slice(j));
}
function commonElements(a, b) {
  const setB = new Set(b);
  return removeDuplicates(a.filter((x) => setB.has(x)));
}
class Stack {
  constructor() { this.items = []; }
  push(x) { this.items.push(x); }
  pop() { return this.items.pop(); }
  peek() { return this.items[this.items.length - 1]; }
  isEmpty() { return this.items.length === 0; }
}
class Queue {
  constructor() { this.items = []; }
  enqueue(x) { this.items.push(x); }
  dequeue() { return this.items.shift(); }
  front() { return this.items[0]; }
  isEmpty() { return this.items.length === 0; }
}
function maxSubarraySum(arr) { // Kadane's algorithm, O(n)
  let best = arr[0], current = arr[0];
  for (let i = 1; i < arr.length; i++) {
    current = Math.max(arr[i], current + arr[i]);
    best = Math.max(best, current);
  }
  return best;
}
function bubbleSort(arr) { // sorting without built-in sort, O(n^2)
  const a = [...arr];
  for (let i = 0; i < a.length; i++)
    for (let j = 0; j < a.length - i - 1; j++)
      if (a[j] > a[j + 1]) [a[j], a[j + 1]] = [a[j + 1], a[j]];
  return a;
}
function binarySearch(arr, target) { // sorted array, O(log n)
  let lo = 0, hi = arr.length - 1;
  while (lo <= hi) {
    const mid = Math.floor((lo + hi) / 2);
    if (arr[mid] === target) return mid;
    if (arr[mid] < target) lo = mid + 1; else hi = mid - 1;
  }
  return -1;
}
function factorial(n) { return n <= 1 ? 1 : n * factorial(n - 1); } // recursion

module.exports = { reverseString, isPalindrome, largest, secondLargest, removeDuplicates,
  findMissingNumber, findDuplicate, charFrequency, firstNonRepeating, mergeSortedArrays,
  commonElements, Stack, Queue, maxSubarraySum, bubbleSort, binarySearch, factorial };
