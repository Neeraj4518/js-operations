/*1.1  variable declaration
let name="neeraj"
var age=20;
const pi=3.14;
console.log(name);
console.log(age);
console.log(pi);*/

/*out put
neeraj
20
3.14*/

/* 1.2 swapping
let a=20;
let b=30;
let temp;
temp=a;
a=b;
b=temp;
console.log("after swaping:");
console.log("a=",a);
console.log("b=",b);
console.log(temp);*/

/*after swaping:
a= 30
b= 20
20*/

// 2.3 operaters
/*rectangle
let length= Number(prompt("enter the length:"));
let breadth=Number(prompt("enter the bredth:"));
let area=length*breadth;
let preimeter=2*(length*breadth);
console.log("area:",area);
console.log("preimeter",preimeter);*/

/*output
enter the length:6
enter the bredth:8
area: 48
preimeter 96*/

/*2.4 checking equalites
let v1="10";
let v2=10;
console.log(v1==v2);
console.log(v1===v2);
/*out put
true
false*/

/*2.5.Even or Odd
let n=prompt("enter the number");
let r=n%2;
if (r==0)
{
    console.log('even');
}
else {
    console.log('odd');
}
output:18==even,15==odd    
*/

/*3.6.voter eligibility
let age=prompt('enter your age:');
if(age>=18)
{
    console.log("eligible");
}
else {
    console.log("not eligible");
}
//output:21==eligible    
*/

/* greatest number
var a= 20;
var b =30;
var c =40;
if(a>b && a>c){
    console.log("a is greater");
}
else if(b>a && b>c){
    console.log("b is greater");
}
else{
    console.log("c is greater");
}
    output
    c is greater*/

 /*3.8.Vowel or Consonant

let a = ['b','c','d','f','g','h','j','k','l','m','n','p','q','r','s','t','v','w','x','y','z'];
let b = ['a','e','i','o','u'];
let c = prompt('Enter the character:').toLowerCase();
if (b.includes(c)) {
    console.log('Vowel');
} else if (a.includes(c)) {
    console.log('Consonant');
} else {
    console.log('Invalid input');
}
    //ouput:a==Vowel,b==Consonant
*/


/*//3.9.Switch Cases//

let a=Number(prompt('enter the a value:'));
let b=Number(prompt('enter the b value:'));
let n=Number(prompt('enter your choice:'));
let c;
switch(n){
    case 1:
        c=a+b;
        console.log('Addition:'+c);
        break;
    case 2:
        c=a-b;
        console.log('Subtraction:'+c);
         break;
    case 3:
         c=a*b;
        console.log('Multiplication:'+c);
         break;
    case 4:
        c=a/b;
        console.log('Division:'+c);
        break;
    case 5:
         c=a%b;
         console.log('Remainder:'+c);
         break;
     default:
         console.log('none');
         break;
}

    output
    enter the a value:4
enter the b value:3
enter your choice:4
Division:1.3333333333333333*/

/*4.10 natural number

let n=Number(prompt("enter the number"));
for(let i=0;i<=n;i++){
    console.log(i);1
}
    output
    enter the number10
0
1
2
3
4
5
6
7
8
9
10*/

/*4.11 multiplayer

let n=Number(prompt("enter the number:"));
let k=Number(prompt("enter the multiplcand:"));
for(let i=1;i<=n;i++){
    let z=k*i;
    console.log(z);


}
    output
    enter the number:10
enter the multiplcand:5
5
10
15
20
25
30
35
40
45
50

=== Code Execution Successful ===*/

/*  4.12 sum of numbers
let n=prompt("enter the number");
 let sum=0;
for(i=1;i<=n;i++){
sum=sum+i;    
    
}console.log(sum)

output
/*enter the number5
15*/

/*4.13.Reversing a number
let r;
let n=Number(prompt('enter the number'));
let rev=0;
while(n > 0) {
            r=n%10;
        rev=rev*10+r;
        n=parseInt(n/10);
}
  console.log(rev);
  output
  enter the number1234
4321*/
/* 4.14 prime number
for (let n = 2; n <= 50; n++) {
    let count = 0;

    // check how many numbers divide n
    for (let i = 1; i <= n; i++) {
        if (n % i === 0) {
            count++;
        }
    }

    // prime numbers have only 2 divisors (1 and itself)
    if (count === 2) {
        console.log(n);
    }
}
    output
 2
3
5
7
11
13
17
19
23
29
31
37
41
43
47*/
/*4.14 string length

let str = prompt('Enter a string:');
let count = 0;
for (let i = 0; i < str.length; i++) 
    {
    let ch = str[i].toLowerCase();
    if (ch === 'a' || ch === 'e' || ch === 'i' || ch === 'o' || ch === 'u') 
        {
        count++;
        }
    }
console.log('Number of vowels:', count);
Enter a string:neeraj
Number of vowels: 1*/

/* 4. palindorm

let str = prompt("enter the string");    


let reversed = str.split("").reverse().join("");


if (str === reversed) {
    console.log(str + " is a palindrome");
} else {
    console.log(str + " is not a palindrome");
}
enter the string:noon
noon is a palindrome*/

/* 4.17 revers string

let  str =prompt("enter the string:");
let reversed = str.split("").reverse().join("");

console.log("Original String: " + str);
console.log("Reversed String: " + reversed);

output
enter the string:neeraj
Original String: neeraj
Reversed String: jareen*/

/*5.18.Replace the spaces with '-'

let str = prompt('Enter a string:');
let replace = str.replace(/ /g, '-');
console.log(replace);
output
Enter a string:neeraj naidu
neeraj-naidu*/

/*5.19.No.of Words In a Sentence
let sentence = prompt('Enter a sentence:');
let words = sentence.trim().split(/\s+/);
console.log('Word count:', words.length);
out put
Enter a sentence:neeraj is a crickter
Word count: 4*/

/*6.20.Largest Array Element
let arr = [12, 5, 81, 200, 44];
let max = arr[0];

for (let i = 1; i < arr.length; i++) {
    if (arr[i] > max) {
        max = arr[i];
    }
}
console.log('Largest element:' + max);

//output:200
*/

/*6.21 reverse array

let arr = [1, 2, 3, 4, 5];
let n = arr.length;

for (let i = 0; i < n / 2; i++) {
    let temp = arr[i];
    arr[i] = arr[n - 1 - i];
    arr[n - 1 - i] = temp;
}

console.log(arr);

out put
[ 5, 4, 3, 2, 1 ]*/


 /*6.22.Element existence in an array
const arr = [1, 2, 3, 4, 5];
const target =Number( prompt("enter the number:"));
if (arr.includes(target)) {
  console.log("Element exists in an array.");
} else {
  console.log("Element does not exist in the array.");
}
outputenter the number:4
Element exists in an array.*/

/*6.23.Adding of two arrays

const arr1 = [1,2,3];
const arr2 = [4,5,6];
const add = arr1.concat(arr2);
console.log(add); 

// output: [1,2,3,4,5,6]
*/

/*6.24.Removing Duplicate numbers
const arr = [1, 2, 2, 3, 4, 4, 5];
const uniqueArr = [...new Set(arr)];
console.log(uniqueArr); 

// output: [1, 2, 3, 4, 5]
*/

/*25 sum of elemnts
let arr = [];
let n = prompt("Enter the number of elements:");
for (let i = 0; i < n; i++) {
  let element = prompt("Enter element:");
  arr.push(Number(element)); 
}
let sum = 0;
for (let i = 0; i < arr.length; i++) {
  sum += arr[i]; 
}
console.log("Sum of all elements in the array is:", sum);
Enter the number of elements:4
Enter element:1234
Enter element:234
Enter element:456
Enter element:234
Sum of all elements in the array is: 2158*/

/*6.26.Factorail
function factorial(n) {
  let result = 1;
  for (let i = 2; i <= n; i++) {
    result *= i;
  }
  return result;
}
console.log(factorial(5)); 

// Output: 120
*/

/*7.27.Max Number
function getMax(arr) 
{
  let max = arr[0];
  for (let i = 1; i < arr.length; i++) 
  {
    if (arr[i] > max) 
    {
      max = arr[i];
    }
  }
  return max;
}
console.log(getMax([4, 9, 2, 11, 3])); 

// Output: 11
*/


/*28 prime number
function prime(n){
    
    for(i=2;i<=n;n++){
        let count=0;
        for(i=1;i<=n;i++){
            if(n % i === 0){
                count++
            }
        }
        if(count === 2){
            return true;
        }
        else{
            return false;
        }
    }
    
}
console.log(prime(5))
out put
ture*/

/*7.29.Upper case Writing
function toTitleCase(str) {
  return str.replace(/\b\w/g, function(char) 
  {
    return char.toUpperCase();
  });
}
console.log(toTitleCase("hello world")); 
// Output: "Hello World"
*/

/*8.30.Creating a student object properties
const student = {
  name: "Alice",
  age: 20,
  marks: 85
};
console.log("Name:", student.name);
console.log("Age:", student.age);
console.log("Marks:", student.marks);

//output: Name: Alice
 Age: 20
Marks: 85
*/

/*8.31.getdetails
const student = {
  name: "Alice",
  age: 20,
  marks: 85,
  getDetails: function() {
    console.log("Name: " + this.name + ", Age: " + this.age + ", Marks: " + this.marks);
  }
};
student.getDetails();  

// Output: Name: Alice, Age: 20, Marks: 85
*/
/*8.32.nested objects
const company = {
  name: "neeraj Solutions",
  ceo: "neeraj",
  departments: {
    IT: "information technology",
    HR: "human resources",
    Finance: "finance department"
  }
};
console.log( company.ceo);
console.log( company.departments.IT);

output
neeraj
information technology*/

/*by key values
function getKeys(obj) 
{
  return Object.keys(obj);
  
}
const person = { name: "neeraj", age: 20, city: "ravivalasa" };
console.log(getKeys(person));
output
[ 'name', 'age', 'city' ]*/

/*3.34.No.of properties
function countProperties(obj) {
  return Object.keys(obj).length;
}
const student = {
  name: "Alice",
  age: 20,
  marks: 85
};
console.log(countProperties(student)); 

// Output: 3
*/