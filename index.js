const addMoreButton = document.getElementById("addmore");
const calculateButton = document.getElementById("calculate");
const inputArea = document.getElementById("input-area");
const answerH4 = document.getElementById("answer");
const incomeInput = document.getElementById("monthly-income");

addMoreButton.addEventListener("click", () => {
  const newInputs = document.createElement("div");
  newInputs.classList.add("input-container");
  newInputs.innerHTML = `
        <input type="text" class="expense-name" placeholder="Expense Name">
        <input type="number" class="expense-amount" placeholder="Amount">
    `;
  inputArea.appendChild(newInputs);
});

calculateButton.addEventListener("click", () => {
  const income = parseFloat(incomeInput.value);
  let totalExpenses = 0;
  const amountInputs = document.querySelectorAll(".expense-amount");
  amountInputs.forEach((input) => {
    const amount = parseFloat(input.value);
    if (!isNaN(amount)) {
      totalExpenses += amount;
    }
  });

  if (isNaN(income)) {
    answerH4.textContent = "Please enter a valid income.";
    return;
  }

  const balance = income - totalExpenses;

  answerH4.innerHTML = `Your Monthly Income: ${income.toFixed(
    2
  )} <br> Total Expenses: ${totalExpenses.toFixed(
    2
  )} <br> Balance: ${balance.toFixed(2)}`;
});
