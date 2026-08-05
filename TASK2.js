// 1
for (var i = 1; i <= 10; i++) {
  console.log(i);
}

// 2
for (var i = 1; i <= 5; i+=2) {
  console.log(i);
}

// 3
var Total_sales = 0; 
for (var i = 1; i <= 15; i++) {
  Total_sales += i; 
}
console.log(`Total sales = ${Total_sales}`);

// 4
var i = 1; 
while (i <= 5) { 
  console.log(i);
  i++;
}

// 5
var i = 8; 
while (i >= 1) { 
  console.log(i);
  i--;
}

// 6
var i = 1;
do{
  console.log(i);
  i++;
} while (i<=5);

// 7
var itemsInCart = 10;

//while loop
console.log(" while loop");

while (itemsInCart < 5) {
  console.log(`ابدأ التسوق! `);
  itemsInCart++;
}

// do...while loop 
console.log(" do while loop ");

do {
  console.log(`ابدأ التسوق! `);
  itemsInCart++;
} while (itemsInCart < 5);

// 8
var userName = "Ali";
var userAge = 22;
var isStudent = true;

console.log(`userName = ${userName} , type = ${typeof userName}`);
console.log(`userAge = ${userAge} , type = ${typeof userAge}`);
console.log(`isStudent = ${isStudent} , type = ${typeof isStudent}`);

// 9
var dbPrice = 10;       
var inputPrice = "10"; 
console.log(dbPrice == inputPrice);
// Output: true ,Compare the value only
console.log(dbPrice === inputPrice);
// Output: false ,Compare the value *and* type

// 10
var userName = prompt("What is your name?");
var welcomeMessage = `Welcome, ${userName}`; 
alert(welcomeMessage);
console.log(welcomeMessage);

// 11

var quantityInput = prompt("What is the number of items?");
var qty1 = parseInt(quantityInput);
console.log("parseInt:", qty1, "typeof:", typeof qty1);
var qty2 = Number(quantityInput);
console.log("Number():", qty2, "typeof:", typeof qty2);
var qty3 = +quantityInput;
console.log("+value:", qty3, "typeof:", typeof qty3);

// 12
var a = 10;
var b = 3;

console.log("Addition:", a + b);
console.log("Subtraction:", a - b);
console.log("Multiplication:", a * b);
console.log("Division:", a / b);
console.log("Modulus (remainder):", a % b);
console.log("Exponent (a ** b):", a ** b);

// 13
var age = prompt("Enter your age:");
age = Number(age);

if (age >= 18) {
    console.log("You can enter");
} else {
    console.log("Sorry, underage");
}

// 14
var grade = prompt("Enter your grade:");
grade = Number(grade);

if (grade >= 90) {
    console.log("A");
} else if (grade >= 80) {
    console.log("B");
} else if (grade >= 70) {
    console.log("C");
} else {
    console.log("F");
}

// 15
var age = Number(prompt("Enter your age:"));

var label = age >= 18 ? "Adult" : "Minor";

console.log(label);

// 16
var day = prompt("Enter the day of the week:");

switch (day) {
    case "Monday":
        console.log("Back to work");
        break;
    case "Friday":
        console.log(" weekend");
        break;
    case "Saturday":
    case "Sunday":
        console.log("Weekend");
        break;
    default:
        console.log(" workday");
}

// 17
var price = Number(prompt("Enter the unit price:"));

for (var i = 1; i <= 10; i++) {
    console.log(i + " x " + price + " = " + (i * price));
}

// 18
var fileSize = Number(prompt("Enter the file size:"));
if (fileSize > 0) {
    for (var i = 1; i <= fileSize; i++) {
        console.log(i);
    }
} else {
    console.log("Invalid file size");
}


// 19
var maxOrder = Number(prompt("Enter the max order ID:"));

for (var i = 2; i <= maxOrder; i += 2) {
    console.log(i, "-> express");
}
for (var i = 1; i <= maxOrder; i += 2) {
    console.log(i, "-> normal");
}

// 20
var students = ["Ahmed", "Sara"];
for (var i = 0; i < students.length; i++) {
    console.log("Student " + (i + 1) + ": " + students[i]);
}

// 21
var expenses = [];
var total = 0;

for (var i = 1; i <= 5; i++) {
    var amount = Number(prompt("Enter expense for day " + i + ":"));
    expenses.push(amount);
    total += amount;
}
var average = total / 5;
console.log("Expenses:", expenses);
console.log("Total:", total);
console.log("Average:", average);

// 22
var correctPin = "1234";
var attempts = 0;
var success = false;

while (attempts < 3) {
    var enteredPin = prompt("Enter your PIN:");
    attempts++;

    if (enteredPin === correctPin) {
        console.log("Access granted!");
        success = true;
        break;
    } else {
        console.log("Wrong PIN. Attempts left: " + (3 - attempts));
    }
}
if (!success) {
    console.log("Access denied. Too many failed attempts.");
}

// 23
var hasAccount = true;
var isVerified = false;

console.log("&&:", hasAccount && isVerified); 
console.log("||:", hasAccount || isVerified); 
console.log("!:", !isVerified);                

if (hasAccount && isVerified) {
    console.log("Welcome back");
} else if (hasAccount && !isVerified) {
    console.log("Please verify your account");
} else {
    console.log("Please sign up");
}

// 24
var a = 40;
var b = 50;
var c = "60"; 
var d = 30;
var e = 30;

var total = a + b + Number(c) + d + e;
console.log("Total:", total); 

for (var i = 1; i <= 20; i++) {
    if (i <= total) {
        console.log(i);
    } else {
        console.log("Too big to print line");
    }
}

// 25
var n = Number(prompt("Enter a number:"));

if (n < 0) {
    console.log("Error: number must not be negative");
    alert("Error: number must not be negative");
} else {
    var factorial = 1;
    for (var i = 1; i <= n; i++) {
        factorial *= i;
    }
    var result = n + "! = " + factorial;
    console.log(result);
    alert(result);
}