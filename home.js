// Log out functionality

document.getElementById('logout-btn')
.addEventListener('click', function(){
    window.location.href = "./index.html";
})


// Add money functionality

const validPin = 1234;

document
  .getElementById("add-money-btn")
  .addEventListener("click", function (event) {
    event.preventDefault();
    // console.log('event happen');

    const bankName = document.getElementById("bank-name").value;
    const bankAccountNumber = document.getElementById(
      "bank-account-number"
    ).value;
    const addAmount = parseInt(document.getElementById("add-amount").value);
    const addPin = parseInt(document.getElementById("add-pin").value);

    const availableBalance = parseInt(
      document.getElementById("available-balance").innerText
    );

    // console.log(availableBalance);

    if (bankName === "" ){
      alert('You have to fill Select to pay field');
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

    document.getElementById("available-balance").innerText =
      totalNewAvailableBalance;
  });

// CashOut money functionality

document
  .getElementById("withdraw-btn")
  .addEventListener("click", function (event) {
    event.preventDefault();

    // console.log('withdraw btn clicked');

    const agentNumber = document.getElementById("agent-number").value;
    const cashOutAmount = parseInt(
      document.getElementById("cash-out-amount").value
    );
    const cashOutPin = parseInt(document.getElementById("cashout-pin").value);

    const availableBalance = parseInt(
      document.getElementById("available-balance").innerText
    );

    if (agentNumber.length < 11) {
        alert("please,provide a valid agent number");
        return;
    }

    if (cashOutPin !== validPin) {
      alert("Please,provide valid pin");
      return;
    }

    const totalNewAvailableBalance = availableBalance - cashOutAmount;

    document.getElementById("available-balance").innerText =
      totalNewAvailableBalance;

  });


  // Transfer Money functionality

  document.getElementById('send-btn')
  .addEventListener('click', function(event){
    event.preventDefault();

    // console.log('transfer btn clicked');

    const userAccountNumber = document.getElementById('user-account-number').value;
    const transferAmount = parseInt(document.getElementById('transfer-amount').value);
    const transferPin = parseInt(document.getElementById("transfer-pin").value);

    const availableBalance = parseInt(document.getElementById('available-balance').innerText);

    if (userAccountNumber.length < 11) {
        alert("please,provide a valid agent number");
        return;
    }

    if (transferPin !== validPin) {
      alert("Please,provide valid pin");
      return;
    }

    const totalNewAvailableBalance = availableBalance - transferAmount;

    document.getElementById("available-balance").innerText =
      totalNewAvailableBalance;

  })


  // Get Bonus functionality
  document.getElementById('bonus-btn')
   .addEventListener('click', function(enter){
    enter.preventDefault();

    // console.log('get bonus btn clicked');

    const bonusCoupon = document.getElementById("get-bonus-coupon").value;
    const bonusAmount = 20;
    const availableBalance = parseInt(document.getElementById('available-balance').innerText);

    if (bonusCoupon === "") {
      alert("You have no Coupon,today.");
      return;
    }

    const totalNewAvailableBalance = availableBalance + bonusAmount;

    document.getElementById("available-balance").innerText =
    totalNewAvailableBalance;

   })


  //  Pay Bill functionality
  document.getElementById("pay-money-btn")
  .addEventListener('click', function(event){
    event.preventDefault();

    // console.log('Pay bill btn clicked')

    const paymentGetaway = document.getElementById('payment-getaway').value;
    const billerAccountNumber = document.getElementById("biller-account-number").value;
    const payAmount = parseInt(document.getElementById("pay-amount").value);
    const paymentPin = parseInt(document.getElementById("payment-pin").value);

    const availableBalance = parseInt(document.getElementById('available-balance').innerText);

    if (paymentGetaway == "" ){
      alert('You have to fill Select to pay field');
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

    document.getElementById("available-balance").innerText =
    totalNewAvailableBalance;

  })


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

document.getElementById("cash-out-btn").addEventListener("click", function () {
  document.getElementById("add-money").style.display = "none";
  document.getElementById("latest-payment").style.display = "none";
  document.getElementById("transfer-money").style.display = "none";
  document.getElementById("get-bonus").style.display = "none";
  document.getElementById("pay-bill").style.display = "none";
  document.getElementById("transaction-history").style.display = "none";
  document.getElementById("cashout-money").style.display = "block";
});

  document.getElementById('transfer-money-btn')
  .addEventListener('click', function(){
    document.getElementById("add-money").style.display = "none";
  document.getElementById("latest-payment").style.display = "none";
  document.getElementById("cashout-money").style.display = "none";
  document.getElementById("get-bonus").style.display = "none";
  document.getElementById("pay-bill").style.display = "none";
  document.getElementById("transaction-history").style.display = "none";
  document.getElementById("transfer-money").style.display = "block";
  })

  document.getElementById("get-bonus-btn")
  .addEventListener('click', function(){
    document.getElementById("add-money").style.display = "none";
  document.getElementById("latest-payment").style.display = "none";
  document.getElementById("cashout-money").style.display = "none";
  document.getElementById("transfer-money").style.display = "none";
  document.getElementById("pay-bill").style.display = "none";
  document.getElementById("transaction-history").style.display = "none";
  document.getElementById("get-bonus").style.display = "block";
  })

  document.getElementById("pay-bill-btn")
  .addEventListener('click', function(){
    document.getElementById("add-money").style.display = "none";
  document.getElementById("latest-payment").style.display = "none";
  document.getElementById("cashout-money").style.display = "none";
  document.getElementById("transfer-money").style.display = "none";
  document.getElementById("get-bonus").style.display = "none";
  document.getElementById("transaction-history").style.display = "none";
  document.getElementById("pay-bill").style.display = "block";
  })

  document.getElementById("transaction-btn")
  .addEventListener('click', function(){
    document.getElementById("add-money").style.display = "none";
  document.getElementById("latest-payment").style.display = "none";
  document.getElementById("cashout-money").style.display = "none";
  document.getElementById("transfer-money").style.display = "none";
  document.getElementById("get-bonus").style.display = "none";
  document.getElementById("pay-bill").style.display = "none";
  document.getElementById("transaction-history").style.display = "block";
  })
