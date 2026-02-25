//String:::
let name = "Umair";
let city = "Lahore";
/*Methods to make string
Single Quotes
Double Quotes
Backticks
*/
let a = "World";
let b = "Hello";
let c = `JavaScript`;

//String Concatenation
let first = "Muhammad";
let last = "Umair";
let full = first + " " + last;
console.log(full);
//Template Literals use backticts and and then we can use variables in ${}
let name1 = "Umair";
let age = 25;
let msg = `My name is ${name1} and I am ${age} years old.`;
console.log(msg);
//String Length
let str1 = "Hello";
console.log(str1.length);

//String Index
let str = "Umair";
console.log(str[0]); // U
console.log(str[1]); // m
//toUpperCase()
let str2 = "umair";
console.log(str2.toUpperCase());
//toLowerCase()
let str3 = "UMAIR";
console.log(str3.toLowerCase());
//trim() it will remove extra spaces:
let str4 = "   Hello   ";
console.log(str4.trim());
//slice provide a specfic part of string
let str5 = "JavaScript";
console.log(str5.slice(0, 4));
//substring() same like slice
let str6 = "JavaScript";
console.log(str6.substring(4, 10));
//replace()
let str7 = "Hello World";
console.log(str7.replace("World", "Umair"));
//includes it check is string is exist or not?
let str8 = "JavaScript";
console.log(str8.includes("Script"));
// split() it will convert srting into array
let str9 = "apple,banana,mango";
console.log(str9.split(","));
//Escape Characters if want to use "" in string
let str10 = 'He said "Hello"';
let str11 = 'He said "Hello"';
//Multiline String use backtricks
let text = `
Hello
This is
JavaScript
`;

//String Immutability means it will make new string not will change in old one
let str12 = "hello";
str12[0] = "H"; // Ye work nahi karega
console.log(str12);

//String vs String Object
let str13 = "Hello";
let str14 = new String("Hello");
console.log(typeof str13);
console.log(typeof str14);
