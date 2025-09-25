let title = document.createElement("h1");
title.innerText = "Odds and Events";

let label = document.createElement("label");
label.innertText = "Add a number to the bank";
label.id = "bank-label";

let input = document.createElement("input");
input.id = "bank-number-input";
input.setAttribute("type", "number");

let addNumberBtn = document.createElement("button");
addNumberBtn.id = "add-number-btn";
addNumberBtn.innerText = "Add number";

let sort1Btn = document.createElement("button");
sort1Btn.id = "sort-1-btn";
sort1Btn.innerText = "Sort 1";

let sortAllBtn = document.createElement("button");
sortAllBtn.id = "sort-all-btn";
sortAllBtn.innerText = "Sort All";

let bankH2 = document.createElement("h2");
bankH2.id = "bank-h2";
bankH2.innerText = "Bank";

let oddsH2 = document.createElement("h2");
oddsH2.id = "odds-h2";
oddsH2.innerText = "Odds";

let evensH2 = document.createElement("h2");
evensH2.id = "evens-h2";
evensH2.innerText = "Evens";

let bankUl = document.createElement("ul");
bankUl.id = "bank-ul";

let oddsUl = document.createElement("ul");
oddsUl.id = "odds-ul";

let evensUl = document.createElement("ul");
evensUl.id = "evens-ul";

let bankNums = [];
let oddsNums = [];
let evensNums = [];

function render() {
  let app = document.querySelector("#app");

  app.append(
    title,
    label,
    input,
    addNumberBtn,
    sort1Btn,
    sortAllBtn,
    bankH2,
    bankUl,
    oddsH2,
    oddsUl,
    evensH2,
    evensUl
  );

  //- The number bank should display all of the numbers that the user has entered.

  bankUl.innerHTML = "";
  for (let i = 0; i < bankNums.length; i++) {
    //console.log("render() bankNums.length: " + bankNums.length);
    //add bankNums to bankUl
    bankUl.append(getListItemComponent(bankNums[i], "bank"));
  }

  oddsUl.innerHTML = "";
  for (let i = 0; i < oddsNums.length; i++) {
    //console.log("render() oddsNums.length: " + oddsNums.length);
    //add oddsNums to oddsUl
    oddsUl.append(getListItemComponent(oddsNums[i], "odds"));
  }

  evensUl.innerHTML = "";
  for (let i = 0; i < evensNums.length; i++) {
    //console.log("render() evensNums.length: " + evensNums.length);
    //add evensNums to evensUl
    evensUl.append(getListItemComponent(evensNums[i], "evens"));
  }
  input.value = null;
}

render();

//- When the user clicks the "Add number" button, the number they entered into the input field should be added to the number bank.

document.querySelector("#add-number-btn").addEventListener("click", (e) => {
  let bankNumberInput = document.getElementById("bank-number-input");
  let numberToAdd = bankNumberInput.value;
  console.log(numberToAdd);
  if (
    !isNaN(numberToAdd) &&
    numberToAdd !== undefined &&
    numberToAdd !== null &&
    numberToAdd !== "" &&
    numberToAdd.length !== 0 &&
    typeof Number(numberToAdd) === "number"
  ) {
    console.log("typeof bankNums: " + typeof bankNums);
    bankNums.push(Number(numberToAdd));
    render();
  }
});

function getListItemComponent(num, type) {
  //type can be bank, odds, or evens
  if (typeof num === "number") {
    let li = document.createElement("li");
    li.id = num;
    li.classList.add("num");
    li.classList.add(type);
    li.innerText = num;
    return li;
  }
}

//- When the "Sort 1" button is clicked, the first number in the number bank is removed and placed into either the odd or even category.

function sort1() {
  if (bankNums.length > 0) {
    console.log("typeof bankNums[0]: " + typeof bankNums[0]);
    if (bankNums[0] % 2 === 0) {
      evensNums.push(bankNums[0]);
      console.log(bankNums);
      bankNums.shift();
      console.log(bankNums);
    } else if (bankNums[0] % 2 !== 0) {
      oddsNums.push(bankNums[0]);
      console.log(bankNums);
      bankNums.shift();
      console.log(bankNums);
    } else {
      console.log("not supposed to get here");
    }
  } else {
    console.log("also not supposed to get here");
  }
}

sort1Btn.addEventListener("click", (e) => {
  sort1();
  render();
});

sortAllBtn.addEventListener("click", (e) => {
  console.log("sort all, repeating " + bankNums.length + " times");

  //had to be careful, because I initially did "i < bankNums.length"
  //but when you pop an element from an array, it decreases the bankNums length
  //so it wouldn't loop as many times as I thought it would

  numLoops = bankNums.length;

  for (let i = 0; i < numLoops; i++) {
    console.log(i);
    sort1();
  }
  render();
  console.log("bankNums: " + bankNums);
  console.log("evensNums: " + evensNums);
  console.log("oddsNums: " + oddsNums);
});

//I originally thought I had to make it so you could click on the numbers to move them from the bank to odds/evens

// function updateLiLocation() {

// }

// function addAppropriateEventListenerToLi(li) {
//     let type = li.classList;
//     if (type.contains("bank")) {
//         li.addEventListener("click", (e) => {
//             let num = Number(li.innerText);
//             if () {

//             }
//         });
//     } else if (type.contains("odds")) {
// li.addEventListener("click", (e) => {

//         });
//     } else if (type.contains("evens")) {
// li.addEventListener("click", (e) => {

//         });
//     } else {
//         console.log("invalid type");
//     }
// }

//- When the "Sort All" button is clicked, all numbers in the number bank are moved into either the odd or even category.
//- Numbers are moved into the correct category based on whether they are odd or even.
//- The numbers in the bank, odd category, and even category are stored as state variables.
//- Functions are used to organize logic involving state changes.
//- The application is rerendered whenever state changes.
//- UI elements are organized into component functions.
//- Event listeners modify state. They do not directly modify the document.
