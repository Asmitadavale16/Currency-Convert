const dropList = document.querySelectorAll(".drop-list select");
const formCurrency = document.querySelector(".form select");
const toCurrency = document.querySelector(".to select");
const getButton = document.querySelector("form button");
const apikey = "YOUR_API_KEY_HERE";


for (let i = 0; i < dropList.length; i++) {
    for (currency_code in country_code) {
        let selected = "";
        if(i == 0){
            selected = currency_code == "USD" ? "selected" : "";
        }else if(i == 1){
            selected = currency_code == "NPR" ? "selected" : "";
        }
        let optionTag = `<option value="${currency_code}" ${selected}>${currency_code}</option>`;
        dropList[i].insertAdjacentHTML("beforeend", optionTag);
    }
}

dropList[i].addEventListener("change", function () {
    updateFlag(this);
});

function updateFlag(element) {
    let currencyCode = element.value;
    let countryCode = countryList[currencyCode];
    let imgTag = element.parentElement.querySelector("img");
    if (imgTag) {
        imgTag.src = `https://flagsapi.com/${countryCode}/flat/64.png`;
    }
}

getButton.addEventListener("click", e => {
    e.preventDefault();
    getExchangeRate();
});

function getExchangeRate(){
    const amountInput = document.querySelector(".amount input")
    let amountVal = amountInput.value;
    if(amountVal === "" || amountVal === "0"){
        amountInput.value = "1";
        amountVal = 1;
    }
    let url = ` https://v6.exchangerate-api.com/v6/${apikey}/latest/${formCurrency.value}`;
    fetch(url)
    .then(response => response.json())
    .then(result => {
        let exchangeRate = result.conversion_rates[toCurrency.value];
        const exchangeRateTxt = document.querySelector(".exchange-rate");
        let totalExchangeRate = (amountVal * exchangeRate).toFixed(2);
    //     exchangeRateTxt.innerText = `${amountVal} ${formCurrency.value} = ${totalExRate} ${toCurrency.value}`;
    // }).catch(() => {
    //     alert("Something went wrong. Please try again later.");
        console.log(totalExchangeRate);
    });

}
