// Log out functionality

document.getElementById("logout-btn").addEventListener("click", function () {
  window.location.href = "./index.html";
});


const validPin = 1234;

// Functions to get input Values
function getInputValueNumber(id) {
  const inputField = document.getElementById(id);
  const inputFieldValue = inputField.value;
  const inputFieldValueNumber = parseInt(inputFieldValue);
  return inputFieldValueNumber;
}

function getInputValue(id) {
  const inputField = document.getElementById(id);
  const inputFieldValue = inputField.value;
  return inputFieldValue;
}

// Functions to get input Texts

function getInnerText(id) {
  const element = document.getElementById(id);
  const elementValue = element.innerText;
  const elementValueNumber = parseInt(elementValue);
  return elementValueNumber;
}

// Function to set innerText

function setInnerText(value) {
  const availableBalanceElement = document.getElementById("available-balance");
  availableBalanceElement.innerText = value;
}

// Function to Toggle

function handleToggle(id) {
  const forms = document.getElementsByClassName("form");

  for (const form of forms) {
    form.style.display = "none";
  }

  document.getElementById(id).style.display = "block";
}

// Add money functionality

document
  .getElementById("add-money-btn")
  .addEventListener("click", function (event) {
    event.preventDefault();
    // console.log('event happen');

    const bankName = getInputValue("bank-name");
    const bankAccountNumber = getInputValue("bank-account-number");
    const addAmount = getInputValueNumber("add-amount");
    const addPin = getInputValueNumber("add-pin");

    const availableBalance = getInnerText("available-balance");

    // console.log(availableBalance);

    if (bankName === "") {
      alert("You have to fill Select to pay field");
      return;
    }

    if (bankAccountNumber.length < 11) {
      alert("Please,provide valid account number");
      return;
    }

    if (addPin !== validPin) {
      alert("Please,provide valid pin");
      return;
    }

    const totalNewAvailableBalance = availableBalance + addAmount;

    setInnerText(totalNewAvailableBalance);
  });

// CashOut money functionality

document
  .getElementById("withdraw-btn")
  .addEventListener("click", function (event) {
    event.preventDefault();

    // console.log('withdraw btn clicked');

    const agentNumber = getInputValue("agent-number");
    const cashOutAmount = getInputValueNumber("cash-out-amount");
    const cashOutPin = getInputValueNumber("cashout-pin");

    const availableBalance = getInnerText("available-balance");

    if (agentNumber.length < 11) {
      alert("please,provide a valid agent number");
      return;
    }

    if (cashOutPin !== validPin) {
      alert("Please,provide valid pin");
      return;
    }

    const totalNewAvailableBalance = availableBalance - cashOutAmount;

    setInnerText(totalNewAvailableBalance);
  });

// Transfer Money functionality

document.getElementById("send-btn").addEventListener("click", function (event) {
  event.preventDefault();

  // console.log('transfer btn clicked');

  const userAccountNumber = getInputValue("user-account-number");
  const transferAmount = getInputValueNumber("transfer-amount");
  const transferPin = getInputValueNumber("transfer-pin");

  const availableBalance = getInnerText("available-balance");

  if (userAccountNumber.length < 11) {
    alert("please,provide a valid agent number");
    return;
  }

  if (transferPin !== validPin) {
    alert("Please,provide valid pin");
    return;
  }

  const totalNewAvailableBalance = availableBalance - transferAmount;

  setInnerText(totalNewAvailableBalance);
});

// Get Bonus functionality
document
  .getElementById("bonus-btn")
  .addEventListener("click", function (enter) {
    enter.preventDefault();

    // console.log('get bonus btn clicked');

    const bonusCoupon = getInputValueNumber("get-bonus-coupon");
    const bonusAmount = 20;
    const availableBalance = getInnerText("available-balance");

    if (bonusCoupon === "") {
      alert("You have no Coupon,today.");
      return;
    }

    const totalNewAvailableBalance = availableBalance + bonusAmount;

    setInnerText(totalNewAvailableBalance);
  });

//  Pay Bill functionality
document
  .getElementById("pay-money-btn")
  .addEventListener("click", function (event) {
    event.preventDefault();

    // console.log('Pay bill btn clicked')

    const paymentGetaway = getInputValue("payment-getaway");
    const billerAccountNumber = getInputValue("biller-account-number");
    const payAmount = getInputValueNumber("pay-amount");
    const paymentPin = getInputValueNumber("payment-pin");

    const availableBalance = getInnerText("available-balance");

    if (paymentGetaway == "") {
      alert("You have to fill Select to pay field");
      return;
    }

    if (billerAccountNumber.length < 11) {
      alert("Please,provide valid account number");
      return;
    }

    if (paymentPin !== validPin) {
      alert("Please,provide valid pin");
      return;
    }

    const totalNewAvailableBalance = availableBalance - payAmount;

    setInnerText(totalNewAvailableBalance);
  });

// Toggling Feature

document.getElementById("add-btn")
 .addEventListener("click", function () {
  handleToggle("add-money");
});

document.getElementById("cash-out-btn")
 .addEventListener("click", function () {
  handleToggle("cashout-money");
});

document
  .getElementById("transfer-money-btn")
  .addEventListener("click", function () {
    handleToggle("transfer-money");
  });

document.getElementById("get-bonus-btn")
 .addEventListener("click", function () {
  handleToggle("get-bonus");
});

document.getElementById("pay-bill-btn")
 .addEventListener("click", function () {
  handleToggle("pay-bill");
});

document
  .getElementById("transaction-btn")
  .addEventListener("click", function () {
    handleToggle("transaction-history");
  });
