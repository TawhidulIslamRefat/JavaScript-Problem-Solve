// Problem 1 Reverse a string
function reverseString (str) {
    let reversed = "";
    for (let i = str.length - 1; i >= 0; i--) {
        reversed += str[i];
    }
    return reversed;
};

const textString = "hello";
// console.log(reverseString(textString));

// Problem 2 Count Vowels in a String
function countVowels (str) {
   let count = 0;
   let Vowels = "aeiou";

   for (let i = 0; i < str.length; i++) {
    if (Vowels.includes(str[i].toLowerCase())) {
        count++;
    }
   }
   return count;
};

const textString1 = "programming";
// console.log(countVowels(textString));

// Problem 3 Check for Palindrome
function Palindrome(string) {
    let reversed = "";
    for (let character of string) {
        reversed = character + reversed;
    }
    return string === reversed;
};

const textString2 = "madam";
const textString3 = "hello";
// console.log(Palindrome(textString2));
// console.log(Palindrome(textString3));

// Problem 4 Find the Maximum Number
function findMaxNumber(array) {
    let maxNumber = 0;

    for (let i = 1; i < array.length; i++) {
        if (array[i] > maxNumber) {
            maxNumber = array[i]
        }
    }
    return maxNumber;
};

const textNumbers = [5,1, 9, 3];
// console.log(findMaxNumber(textNumbers));

// Problem 5 Remove Duplicates from an Array
function removeDuplicates(array) {
    
    let uniqueArray = [];

    for (let num of array) {
        if (!uniqueArray.includes(num)) {
            uniqueArray.push(num);
        }
    }
    return uniqueArray;
};

const textDuplicate = [1, 2, 2, 3, 4, 4];
// console.log(removeDuplicates(textDuplicate));

// Problem 6 Sum of All Numbers in an Array
function sumArray(array) {
    let sum = 0;

    for (let i = 0; i < array.length; i++) {
        sum  += array[i];
    }
    return sum;
};

const textSumOfArray = [1, 2, 3, 4]
// console.log(sumArray(textSumOfArray));

//  Problem 7 Find Even Numbers in an Array
function findEvenNumber(array) {
    let evenNumbers = [];

    for (let i = 0; i < array.length; i++) {
       if (array[i] % 2 === 0) {
        evenNumbers.push(array[i])
       }       
    }
      return evenNumbers;
};

const textFindEvenNumber = [1, 2, 3, 4, 5, 6];
// console.log(findEvenNumber(textFindEvenNumber));

//  Problem 8 Capitalize First Letter of Each Word
function capitalizeFirstLetterOfWord (string) {
   let words = string.split(" ");
   let result = [];

   for (let i = 0; i < words.length; i++) {
    let word = words[i][0].toUpperCase() + words[i].slice(1);
    result.push(word);
   }
  return result.join(" "); 
};

const checkCapitalize = "hello world";
// console.log(capitalizeFirstLetterOfWord(checkCapitalize));

// Problem 9 Find the Factorial of a Number
function Factorial(number) {
    let result = 1;
    for (let i = 1; i <= number; i++) {
        result *= i;
    }
   return result;
};

const checkFactorialOfNumber = 5;
// console.log(Factorial(checkFactorialOfNumber));

// Problem 10 PingPong Challenge
function PingPong() {
    let result = [];
    for (let i = 1; i <= 20; i++) {
        if (i % 3 === 0 && i % 5 === 0) {
            result.push("PingPong");
        } else if (i % 3 === 0) {
            result.push("Ping");
        } else if (i % 5 === 0) {
          result.push("Pong");
        } else {
            result.push(i);
        }
    }
    console.log(result.join(", "));
};

// PingPong();