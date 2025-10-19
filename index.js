// initialize the count as zero
let count = 0;
let countEl = document.getElementById("count-el");
let saveEl = document.getElementById('save-el');

// listen for clicks on the increment button
const button = document.getElementById("increment-btn");

// change the variable in html to reflect the new count
button.onclick = function () {
  countEl.innerText = count++;
  countEl.innerText = count;
};

let totalCount = 0;
let totalAmount = document.getElementById("total-id");

const saveButton = document.getElementById("save-btn");

saveButton.onclick = function () {
  totalAmount.innerText = totalCount += count;
  saveEl.textContent += ` ${count} -`;
  resetCount();
};

function resetCount() {
  countEl.innerText = 0;
  count = 0;
}

let welcomeEl = document.getElementById("welcome-el");
let myName = "User";
let greeting = "Welcome back";

welcomeEl.innerText += `${greeting} ${myName}`;

welcomeEl.innerText += '😀';