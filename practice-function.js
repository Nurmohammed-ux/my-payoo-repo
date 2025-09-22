// Shared function for inputfield

function getInputValueNumber(id) {
    const inputField = document.getElementById(id);
    const inputFieldValue = inputField.value;
    const inputFieldValueNumber = parseInt(inputFieldValue);
    return inputFieldValueNumber;

    // Alternate
    // parseInt(document.getElementById(id).value)
}


function getInputValue(id) {
    const inputField = document.getElementById(id);
    const inputFieldValue = inputField.value;
    return inputFieldValue;
}

function getInnerText(id) {
    const element = document.getElementById(id);
    const elementValue = element.innerText;
    const elementValueNumber = parseInt(elementValue);
    return elementValueNumber;
}

function setInnerText(value) {
    const availableBalanceElement = document.getElementById("available-balance");
    availableBalanceElement.innerText = value;
}

// Toggling Feature


document.getElementById("add-btn").addEventListener("click", function () {
 
    document.getElementById("cashout-money").style.display = "none";
  document.getElementById("latest-payment").style.display = "none";
  document.getElementById("transfer-money").style.display = "none";
  document.getElementById("get-bonus").style.display = "none";
  document.getElementById("pay-bill").style.display = "none";
  document.getElementById("transaction-history").style.display = "none";

  document.getElementById("add-money").style.display = "block";

});

//alternate
document.getElementById("add-money-btn")
  .addEventListener('click', function(){
     
  const forms = document.getElementsByClassName("form");

  for (const form of forms) {
    form.style.display = "none";
  }

  document.getElementById("add-money").style.display = "none";
  })

//   Alternate

function handleToggle(id) {

    const forms = document.getElementsByClassName("form");

  for (const form of forms) {
    form.style.display = "none";
  }

  document.getElementById(id).style.display = "none";
}


document.getElementById("add-money-btn")
  .addEventListener('click', function() {
    handleToggle("add-money");
  })