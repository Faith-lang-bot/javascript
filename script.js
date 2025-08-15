let userName = prompt("What's your name?");

if (userName) {
  console.log(`Hello, ${userName}! Welcome to the assignment.`);
  document.body.innerHTML += `<h2>Hello, ${userName}!</h2>`;
} else {
  console.log("Hello, guest!");
  document.body.innerHTML += `<h2>Hello, guest!</h2>`;
}

function calculateTotalPrice(price, taxRate) {
  return price + (price * taxRate);
}

function shout(text) {
  return text.toUpperCase();
}


let total = calculateTotalPrice(100, 0.15);
console.log(`Total price with tax: $${total.toFixed(2)}`);

console.log(shout("this is a function example"));

for (let i = 5; i > 0; i--) {
  console.log(`Countdown: ${i}`);
}

const fruits = ['apple', 'banana', 'cherry'];
fruits.forEach(fruit => {
  console.log(`I like ${fruit}`);
});

const header = document.querySelector('h1');
if (header) {
  header.textContent = "JavaScript Fundamentals Assignment";
}

const button = document.createElement('button');
button.textContent = "Click me!";
document.body.appendChild(button);

button.addEventListener('click', () => {
  alert("Button clicked!");
});

const newParagraph = document.createElement('p');
newParagraph.textContent = "This paragraph was created using JavaScript!";
document.body.appendChild(newParagraph);
