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

// ---------- 1) while loop ----------
console.log(" while loop");

while (itemsInCart < 5) {
  console.log(`ابدأ التسوق! سلتك فاضية تقريبًا`);
  itemsInCart++;
}

// ---------- 2) do...while loop ----------
console.log(" do while loop ");

do {
  console.log(`ابدأ التسوق! سلتك فاضية تقريبًا`);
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
