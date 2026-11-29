
// The browser runs it from top to bottom, one statement at a time.




// Part 1: Date Display


const todayDate = new Date();

// getMonth() returns 0 -11. Add 1 to match true # of months in a year.
const monthNumber = todayDate.getMonth() + 1;

// getDate() (1-31).
const dayNumber = todayDate.getDate();
const yearNumber = todayDate.getFullYear();
const monthText = String(monthNumber).padStart(2, "0");
const dayText = String(dayNumber).padStart(2, "0");

const dateMessage = "Today is " + monthText + "/" + dayText + "/" + yearNumber;

document.getElementById("dateOutput").textContent = dateMessage;



// Part 2: convert #'s


// Four STRING values
const valueOne = "42";       // numeric string, whole number
const valueTwo = "19.75";    // numeric string with a decimal
const valueThree = "hello";  // text that can NOT become a number
const valueFour = "100";     // numeric string, whole number

// ---- Value One ----
// Number() tries to convert text to a number. If it can't, it gives NaN
const convertedOne = Number(valueOne);
// True only when the value is NaN.
const isNaNOne = Number.isNaN(convertedOne);
// True when the number has no decimal part.
const isIntegerOne = Number.isInteger(convertedOne);
// quote marks inside a string.
let resultOne = "Original: \"" + valueOne + "\" → Converted: " + convertedOne +
  " → isNaN: " + isNaNOne + " → isInteger: " + isIntegerOne;
// if/else #1
let messageOne;
if (isNaNOne) {
  messageOne = "This value is not a valid number.";
} else {
  messageOne = "This value is a valid number.";
}

// ---- Value Two ----
const convertedTwo = Number(valueTwo);
const isNaNTwo = Number.isNaN(convertedTwo);
const isIntegerTwo = Number.isInteger(convertedTwo);
let resultTwo = "Original: \"" + valueTwo + "\" → Converted: " + convertedTwo +
  " → isNaN: " + isNaNTwo + " → isInteger: " + isIntegerTwo;
// if/else #2: integer check test
let messageTwo;
if (isIntegerTwo) {
  messageTwo = "This value is an integer.";
} else {
  messageTwo = "This value is a number with a decimal part, not an integer.";
}

// ---- Value Three ----
const convertedThree = Number(valueThree);   // "hello" becomes NaN
const isNaNThree = Number.isNaN(convertedThree);
const isIntegerThree = Number.isInteger(convertedThree); // NaN is not an integer
let resultThree = "Original: \"" + valueThree + "\" → Converted: " + convertedThree +
  " → isNaN: " + isNaNThree + " → isInteger: " + isIntegerThree;
// if/else #3
let messageThree;
if (isNaNThree) {
  messageThree = "This value is not a valid number.";
} else {
  messageThree = "This value is a valid number.";
}

// ---- Value Four ----
const convertedFour = Number(valueFour);
const isNaNFour = Number.isNaN(convertedFour);
const isIntegerFour = Number.isInteger(convertedFour);
let resultFour = "Original: \"" + valueFour + "\" → Converted: " + convertedFour +
  " → isNaN: " + isNaNFour + " → isInteger: " + isIntegerFour;

let messageFour;
if (isIntegerFour && convertedFour >= 100) {   // && means "and"
  messageFour = "This value is an integer and is 100 or more.";
} else {
  messageFour = "This value is either not an integer or is under 100.";
}

// Combine into ONE string of HTML.

const conversionHtml =
  "<ul>" +
  "<li>" + resultOne + "<span class=\"message\">" + messageOne + "</span></li>" +
  "<li>" + resultTwo + "<span class=\"message\">" + messageTwo + "</span></li>" +
  "<li>" + resultThree + "<span class=\"message\">" + messageThree + "</span></li>" +
  "<li>" + resultFour + "<span class=\"message\">" + messageFour + "</span></li>" +
  "</ul>";


document.getElementById("numberConversionOutput").innerHTML = conversionHtml;



// Part 3: Math & Formatting

// Option A (price calculator) + Option C (toLocaleString).

const itemPrice = 24.99;    
const quantity = 3;         
const taxRate = 0.0825;     
const shippingCost = 5.5;  


const subtotal = itemPrice * quantity;


const taxAmount = subtotal * taxRate;

// if/else #5: free shipping for orders >= $50
let finalShipping;
let shippingNote;
if (subtotal >= 50) {
  finalShipping = 0;
  shippingNote = "Free shipping applied (subtotal is $50 or more).";
} else {
  finalShipping = shippingCost;
  shippingNote = "Shipping charged (subtotal is under $50).";
}

// Total cost
const totalCost = subtotal + taxAmount + finalShipping;

// saved from free shipping
const shippingSaved = shippingCost - finalShipping;

// toFixed(2) rounds to 2 decimal places and returns TEXT.
const subtotalText = subtotal.toFixed(2);
const taxText = taxAmount.toFixed(2);
const totalText = totalCost.toFixed(2);

// Large number display: toLocaleString() adds thousands separators
const cityPopulation = 3898747;
const populationText = cityPopulation.toLocaleString("en-US");

// Number.parseFloat() reads a decimal number from the beginning of string, "12.5kg" becomes 12.5.
const weightText = "12.5kg";
const weightNumber = Number.parseFloat(weightText);
const doubleWeight = weightNumber * 2; 

//output HTML as one string.
const mathHtml =
  "<ul>" +
  "<li>Item price: $" + itemPrice + " × " + quantity + " items = subtotal $" + subtotalText + "</li>" +
  "<li>Tax at " + (taxRate * 100) + "%: $" + taxText + "</li>" +
  "<li>Shipping: $" + finalShipping.toFixed(2) + " (saved $" + shippingSaved.toFixed(2) + ")" +
  "<span class=\"message\">" + shippingNote + "</span></li>" +
  "<li><strong>Total cost: $" + totalText + "</strong></li>" +
  "<li>Large number with commas: " + populationText + "</li>" +
  "<li>parseFloat(\"" + weightText + "\") = " + weightNumber + ", doubled = " + doubleWeight + "</li>" +
  "</ul>";

document.getElementById("mathOutput").innerHTML = mathHtml;
