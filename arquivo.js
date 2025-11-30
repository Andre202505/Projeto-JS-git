const convertButton = document.querySelector(".convert-button")
const currencySelectd = document.querySelector(".currency-selectd")

function convertValues() {
    const inputCurrencyValue = document.querySelector(".input-currency").value
    const currencyValueToConvest = document.querySelector(".currency-value-to-convert")
    const currencyValueConvertder = document.querySelector(".currency-value")

    const dolarToday = 5.29
    const euroToday = 6.13
    const libraToday = 6.94




    if (currencySelectd.value == "dolar") {
        currencyValueConvertder.innerHTML = new Intl.NumberFormat("en-US", {
            style: "currency",
            currency: "USD"
        }).format(inputCurrencyValue / dolarToday)
    }


    if (currencySelectd.value == "euro") {
        currencyValueConvertder.innerHTML = new Intl.NumberFormat("de-DE", {
            style: "currency",
            currency: "EUR"
        }).format(inputCurrencyValue / euroToday)
    }

    if (currencySelectd.value == "libra") {
        currencyValueConvertder.innerHTML = new Intl.NumberFormat("en-UK", {
            style: "currency",
            currency: "GBP"
        }).format(inputCurrencyValue / libraToday)
    }


    currencyValueToConvest.innerHTML = new Intl.NumberFormat("pt-BR", {
        style: "currency",
        currency: "BRL"
    }).format(inputCurrencyValue)


}
function changeCurrency() {
    const currencyName = document.getElementById("currency-name")
    const currencyImage = document.querySelector(".image-dola")

    if (currencySelectd.value == "dolar") {
        currencyName.innerHTML = "Dóla americano"
        currencyImage.src = "./assets/dola.png"
    }
    if (currencySelectd.value == "euro") {
        currencyName.innerHTML = "euro"
        currencyImage.src = "./assets/euro.png"
    }
    if (currencySelectd.value == "libra") {
        currencyName.innerHTML = "libra"
        currencyImage.src = "./assets/libra.png"
    }
    if (currencySelectd.value == "real") {
        currencyName.innerHTML = "real"
        currencyImage.src = "./assets/real.png"
    }

    convertValues()

}


currencySelectd.addEventListener("change", changeCurrency)
convertButton.addEventListener("click", convertValues)