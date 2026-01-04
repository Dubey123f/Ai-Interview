export const dsaQuestions = {
  easy: [
    {
      text: "Write a function to find the two numbers in an array that add up to a target sum. Return their indices.",
      type: "code",
      difficulty: "easy",
      testCases: [
        { input: "[2, 7, 11, 15], target=9", expected: "[0, 1]" },
        { input: "[3, 2, 4], target=6", expected: "[1, 2]" },
        { input: "[3, 3], target=6", expected: "[0, 1]" },
      ],
    },
    {
      text: "Implement a function that reverses an array in place without using extra space.",
      type: "code",
      difficulty: "easy",
      testCases: [
        { input: "[1, 2, 3, 4, 5]", expected: "[5, 4, 3, 2, 1]" },
        { input: "[1, 2]", expected: "[2, 1]" },
        { input: "[1]", expected: "[1]" },
      ],
    },
    {
      text: "Write a function to find the maximum element in an array.",
      type: "code",
      difficulty: "easy",
      testCases: [
        { input: "[3, 9, 2, 10, 1]", expected: "10" },
        { input: "[-5, -2, -10]", expected: "-2" },
        { input: "[42]", expected: "42" },
      ],
    },
    {
      text: "Implement a function to check if a string is a palindrome.",
      type: "code",
      difficulty: "easy",
      testCases: [
        { input: '"racecar"', expected: "true" },
        { input: '"hello"', expected: "false" },
        { input: '"A man a plan a canal Panama"', expected: "true (ignore case/spaces)" },
      ],
    },
    {
      text: "Write a function to find the middle element of a singly linked list.",
      type: "code",
      difficulty: "easy",
      testCases: [
        { input: "[1, 2, 3, 4, 5]", expected: "3" },
        { input: "[1, 2, 3, 4, 5, 6]", expected: "3 or 4" },
        { input: "[1]", expected: "1" },
      ],
    },
  ],
  medium: [
    {
      text: "Write a function to find the longest substring without repeating characters.",
      type: "code",
      difficulty: "medium",
      testCases: [
        { input: '"abcabcbb"', expected: '3 ("abc")' },
        { input: '"bbbbb"', expected: '1 ("b")' },
        { input: '"pwwkew"', expected: '3 ("wke")' },
      ],
    },
    {
      text: "Implement a function to rotate an array right by k steps.",
      type: "code",
      difficulty: "medium",
      testCases: [
        { input: "[1, 2, 3, 4, 5], k=2", expected: "[4, 5, 1, 2, 3]" },
        { input: "[1, 2], k=1", expected: "[2, 1]" },
        { input: "[1], k=1", expected: "[1]" },
      ],
    },
    {
      text: "Write a function to find all pairs in an array that sum to a target. Handle duplicates.",
      type: "code",
      difficulty: "medium",
      testCases: [
        { input: "[1, 5, 7, -1, 5], target=6", expected: "[[1, 5], [7, -1]]" },
        { input: "[2, 2, 3, 4], target=4", expected: "[[2, 2]]" },
        { input: "[1, 2, 3], target=10", expected: "[]" },
      ],
    },
    {
      text: "Implement binary search on a sorted array.",
      type: "code",
      difficulty: "medium",
      testCases: [
        { input: "[1, 3, 5, 6], target=5", expected: "2" },
        { input: "[1, 3, 5, 6], target=7", expected: "-1" },
        { input: "[1, 3, 5, 6], target=0", expected: "-1" },
      ],
    },
    {
      text: "Write a function to merge two sorted arrays into one sorted array.",
      type: "code",
      difficulty: "medium",
      testCases: [
        { input: "[1, 3, 5], [2, 4, 6]", expected: "[1, 2, 3, 4, 5, 6]" },
        { input: "[1], [0]", expected: "[0, 1]" },
        { input: "[], [1, 2, 3]", expected: "[1, 2, 3]" },
      ],
    },
  ],
  hard: [
    {
      text: "Write a function to find the longest increasing subsequence in an array.",
      type: "code",
      difficulty: "hard",
      testCases: [
        { input: "[10, 9, 2, 5, 3, 7, 101, 18]", expected: "4 ([2, 3, 7, 101])" },
        { input: "[0, 1, 0, 4, 4, 4, 3, 2, 1]", expected: "2 ([0, 1] or [0, 4] etc)" },
        { input: "[3, 10, 2, 1, 20]", expected: "3 ([3, 10, 20])" },
      ],
    },
    {
      text: "Implement a function to find the median of two sorted arrays.",
      type: "code",
      difficulty: "hard",
      testCases: [
        { input: "[1, 3], [2]", expected: "2.0" },
        { input: "[1, 2], [3, 4]", expected: "2.5" },
        { input: "[], [1]", expected: "1" },
      ],
    },
    {
      text: "Write a function to solve the word break problem using dynamic programming.",
      type: "code",
      difficulty: "hard",
      testCases: [
        { input: '"leetcode", ["leet", "code"]', expected: "true" },
        { input: '"applepenapple", ["apple", "pen"]', expected: "true" },
        { input: '"catsandog", ["cat", "cats", "and", "sand", "dog"]', expected: "false" },
      ],
    },
    {
      text: "Implement a function to find all unique paths in an m x n grid.",
      type: "code",
      difficulty: "hard",
      testCases: [
        { input: "3x7", expected: "28" },
        { input: "3x3", expected: "6" },
        { input: "1x1", expected: "1" },
      ],
    },
    {
      text: "Write a function to solve the container with most water problem optimally.",
      type: "code",
      difficulty: "hard",
      testCases: [
        { input: "[1,8,6,2,5,4,8,3,7]", expected: "49" },
        { input: "[1, 1]", expected: "1" },
        { input: "[2, 3, 4, 5, 18, 17, 6]", expected: "17" },
      ],
    },
  ],
}
