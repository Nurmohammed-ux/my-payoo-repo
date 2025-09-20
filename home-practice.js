
const pinNumber = 1234;

document.getElementById('add-money-btn')
.addEventListener('click', function(event){
    const bankName = document.getElementById('bank-name').value;
    const bankAccountNumber = document.getElementById('bank-account-number').value;
    const addAmount = parseInt(document.getElementById('add-amount').value);
    const addPin = parseInt(document.getElementById("add-pin").value);

    const availableBalance = parseInt(document.getElementById('available-balance').innerText);

    if (bankAccountNumber.length < 11) {
        alert("Please,provide 11 digit account number");
        return;
    }

    if (addPin !== pinNumber) {
        alert("Please,provide valid pin number");
        return;
    }

    const totalNewAvailableBalance = availableBalance + addAmount;

    document.getElementById('available-balance').innerText = totalNewAvailableBalance;
})